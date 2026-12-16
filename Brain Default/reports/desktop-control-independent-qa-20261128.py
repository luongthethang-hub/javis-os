import sys, unittest, threading
sys.path.insert(0, 'sandbox/desktop-control-prototype')
from policy import Fixture, Controller

class IndependentQA(unittest.TestCase):
    def test_rejected_inputs_do_not_mutate_or_consume_limit(self):
        f=Fixture(); c=Controller(f, 1)
        for a,v in [('send',''),('post',''),('comment',''),('fixture_text','FAKE_OTP_8675309'),('fixture_increment','FAKE_PASSWORD_8675309'),('keyboard','Enter')]:
            with self.assertRaises(PermissionError): c.act(a,v)
        self.assertEqual((f.count,f.text,c.limit),(0,'',1))
    def test_stop_ack_blocks_future_actions_across_threads(self):
        f=Fixture(); c=Controller(f,100)
        c.act('fixture_increment'); t=threading.Thread(target=c.stop); t.start(); t.join(2)
        self.assertFalse(t.is_alive())
        for _ in range(100):
            with self.assertRaises(PermissionError): c.act('fixture_increment')
        self.assertEqual(f.count,1)
    def test_changed_target_and_inactive_never_mutate(self):
        f=Fixture(); c=Controller(f); f.identity=object()
        with self.assertRaises(PermissionError): c.act('fixture_increment')
        f=Fixture(); c=Controller(f); f.active=False
        with self.assertRaises(PermissionError): c.act('fixture_text','HELLO_FIXTURE')
        self.assertEqual((f.count,f.text),(0,''))
    def test_before_after_and_limit(self):
        f=Fixture(); c=Controller(f,2)
        self.assertEqual(c.act('fixture_text','HELLO_FIXTURE'), {'before':(0,False),'after':(0,True)})
        self.assertEqual(c.act('fixture_increment'), {'before':(0,True),'after':(1,True)})
        with self.assertRaises(PermissionError): c.act('fixture_increment')

if __name__ == '__main__': unittest.main(verbosity=2)
