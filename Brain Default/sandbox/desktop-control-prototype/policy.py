"""Isolated policy prototype. NO operating-system mouse or keyboard access."""
import threading

class Fixture:
    def __init__(self):
        self.count = 0
        self.text = ''
        self.identity = object()
        self.active = True

class Controller:
    def __init__(self, fixture, limit=5):
        self.fixture, self.identity, self.limit = fixture, fixture.identity, limit
        self.stopped = False
        self.lock = threading.Lock()

    def stop(self):
        with self.lock:
            self.stopped = True

    def act(self, action, value=''):
        with self.lock:
            f = self.fixture
            if self.stopped or not f.active or f.identity is not self.identity or self.limit <= 0:
                raise PermissionError('stopped, changed target, or limit reached')
            if action not in ('fixture_increment', 'fixture_text'):
                raise PermissionError('action not explicitly allowed')
            # Only a fixed non-secret sentinel is accepted; no arbitrary text/logging.
            if value != ('' if action == 'fixture_increment' else 'HELLO_FIXTURE'):
                raise PermissionError('input not explicitly allowed')
            before = (f.count, bool(f.text))
            if action == 'fixture_increment':
                f.count += 1
            else:
                f.text = value
            self.limit -= 1
            return {'before': before, 'after': (f.count, bool(f.text))}
