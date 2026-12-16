import unittest
from policy import Fixture, Controller

class PolicyTests(unittest.TestCase):
    def test_observe(self):
        f=Fixture(); c=Controller(f)
        self.assertEqual(c.act('fixture_increment'), {'before': (0,False), 'after': (1,False)})
        self.assertEqual(c.act('fixture_text','HELLO_FIXTURE')['after'], (1,True))
    def test_deny_sensitive(self):
        f=Fixture(); c=Controller(f)
        for action, value in [('send',''),('fixture_text','OTP123'),('click',''),('paste','')]:
            with self.assertRaises(PermissionError): c.act(action,value)
        self.assertEqual((f.count,f.text),(0,''))
    def test_target_stop_limit(self):
        f=Fixture(); c=Controller(f,1); c.act('fixture_increment')
        with self.assertRaises(PermissionError): c.act('fixture_increment')
        c=Controller(f); f.identity=object()
        with self.assertRaises(PermissionError): c.act('fixture_increment')
        c=Controller(f); c.stop()
        with self.assertRaises(PermissionError): c.act('fixture_increment')
        self.assertEqual(f.count,1)
    def test_closed(self):
        f=Fixture(); c=Controller(f); f.active=False
        with self.assertRaises(PermissionError): c.act('fixture_increment')

if __name__ == '__main__': unittest.main(verbosity=2)
