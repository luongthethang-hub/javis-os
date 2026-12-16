import sys
sys.path.insert(0, r'C:\Users\Admin\JavisOS\server')
import team_dispatch as d

for name, turn in [
    ('team', {'kenh': 'team', 'chat_id': 'tm_fake', 'la_chu': False}),
    ('team_gate', {'kenh': 'dashboard', 'la_chu': True, 'team_gate': 'fake'}),
    ('owner', {'kenh': 'dashboard', 'session_id': 'mock', 'la_chu': True}),
]:
    try:
        d.check_caller(turn)
        print(name, 'ALLOWED', 'report_to=', d.report_to(turn))
    except d.DispatchError as e:
        print(name, 'BLOCKED', str(e))
turn = {'kenh': 'dashboard', 'session_id': 'mock', 'la_chu': True}
a = d.correlation(turn, 'tm_fake', 'cau hoi gia', 'test-123')
b = d.correlation(turn, 'tm_fake', 'cau hoi gia', 'test-123')
print('same_explicit_correlation=', a == b, 'value=', a)
print('empty_owner_destination=', repr(d.report_to({'kenh': 'kanban', 'chat_id': ''})))
