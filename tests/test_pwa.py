"""La instalación web no debe alterar sesiones ni conservar respuestas privadas."""
import json
from pathlib import Path

def test_pwa_manifest_and_icons(client):
    response = client.get('/static/manifest.webmanifest')
    assert response.status_code == 200
    data = json.loads(response.data)
    assert data['start_url'] == '/login'
    assert data['scope'] == '/'
    assert data['display'] == 'standalone'
    for icon in data['icons']:
        downloaded = client.get(icon['src'])
        assert downloaded.status_code == 200
        assert downloaded.data.startswith(b'\x89PNG\r\n\x1a\n')
    assert 'service_worker' not in data

def test_login_offers_install_without_changing_authentication(client):
    response = client.get('/login')
    assert response.status_code == 200
    assert b'INSTALAR EN MI COMPUTADORA' in response.data
    assert b'manifest.webmanifest' in response.data
    assert b'js/install.js' in response.data
    assert b'css/install.css' in response.data
    assert b'name="password"' in response.data
    assert b'name="csrf_token"' in response.data

def test_no_service_worker_is_registered():
    path = Path(__file__).resolve().parents[1] / 'app' / 'static' / 'js' / 'install.js'
    source = path.read_text(encoding='utf-8')
    assert 'serviceWorker.register' not in source
    assert 'caches.open' not in source
    assert 'localStorage' not in source
