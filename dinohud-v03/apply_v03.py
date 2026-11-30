"""DinoHUD 0.3 UI layer for pinned KaizerHUD Studio source. GPL-3.0."""
from pathlib import Path
import json
import re
import shutil
import sys

ROOT = Path(sys.argv[1]).resolve()
HERE = Path(__file__).resolve().parent

LABELS = {
    'Namespace':'Định danh gói', 'Properties':'Thuộc tính','Layers':'Lớp',
    'General':'Tổng quan','Name':'Tên','Group':'Nhóm','Image':'Hình ảnh','Text':'Văn bản',
    'No image loaded':'Chưa có ảnh','Change Image':'Đổi ảnh','Size':'Kích thước',
    'Texture':'Texture','Color':'Màu sắc','Scoreboard Text':'Văn bản scoreboard',
    'Index':'Chỉ số','Pad Length':'Độ dài đệm','Font Size':'Cỡ chữ','Shadow':'Đổ bóng',
    'Text Align':'Căn chữ','Text Offset':'Độ lệch chữ','Nameplate Text':'Tên hiển thị',
    'Bossbar Text':'Văn bản bossbar','Prefix':'Tiền tố','Minimap':'Bản đồ nhỏ',
    'Shape':'Hình dạng','Area':'Khu vực','Background':'Nền','Background Opacity':'Độ mờ nền',
    'Frame':'Khung','Frame Color':'Màu khung','Frame Picture':'Ảnh khung',
    'Frame Margin':'Lề khung','Remove':'Gỡ bỏ','Doll Size':'Cỡ mô hình','Doll Offset':'Độ lệch mô hình',
    'Image Zoom':'Thu phóng ảnh','Bar Settings':'Cài đặt thanh chỉ số','Bar Type':'Loại thanh',
    'Tag Prefix':'Tiền tố thẻ','Texture Path':'Đường dẫn texture','Bar Color':'Màu thanh',
    'Deplete Dir.':'Hướng giảm','Preview':'Xem trước','XP Label Settings':'Cài đặt nhãn XP',
    'Visibility Condition':'Điều kiện hiển thị','Hide when condition is true instead of show':'Ẩn khi điều kiện đúng',
    'Position':'Vị trí','Linked Position':'Vị trí liên kết','Position Source':'Nguồn vị trí',
    'Select element':'Chọn thành phần','Current Source':'Nguồn hiện tại','Lock Position':'Khóa vị trí',
    'Anchor':'Điểm neo','Offset':'Độ lệch','Display':'Hiển thị','Layer':'Lớp','Alpha':'Độ trong suốt',
    'Duplicate':'Nhân bản','Delete':'Xóa','Alignment':'Căn chỉnh','Left':'Trái','Right':'Phải',
    'Top':'Trên','Middle':'Giữa','Bottom':'Dưới','Distribute':'Phân bố','H-Space':'Giãn ngang',
    'V-Space':'Giãn dọc','Duplicate All':'Nhân bản tất cả','Delete All':'Xóa tất cả',
    'Operator':'Toán tử','Compare Value':'Giá trị so sánh','Invert Result':'Đảo điều kiện',
    'Texts are always shown in the Bedrock export.':'Văn bản luôn hiển thị trong gói Bedrock.',
    'Select an element to edit its properties':'Chọn một thành phần để chỉnh sửa thuộc tính.',
    'Preview · test values':'Xem trước · giá trị thử','This page has no PAPI conditions.':'Trang này không có điều kiện PAPI.',
    'Real values from the server':'Giá trị thật từ máy chủ','Load the online players first.':'Hãy tải danh sách người chơi online trước.',
    'Every element shows.':'Mọi thành phần đều hiển thị.','Clear test values':'Xóa giá trị thử',
    'Make this page full screen':'Toàn màn hình trang này','All pages full screen':'Toàn màn hình mọi trang',
    'No picture':'Chưa có ảnh','Choose…':'Chọn…','Shape…':'Hình dạng…',
    'Make component':'Tạo thành phần dùng chung','Insert':'Thêm','Component':'Thành phần dùng chung',
    'Detach':'Tách liên kết','Repeat (list / grid)':'Lặp (danh sách / lưới)','Fit step':'Căn bước lặp',
    'Ungroup':'Bỏ nhóm','Add':'Thêm','Make total 100':'Đặt tổng bằng 100',
    'Give this item':'Tặng vật phẩm này','Actions':'Hành động','Effects':'Hiệu ứng',
    'Size to picture':'Khớp kích thước ảnh','Look':'Giao diện','Toggle Switch (ON / OFF)':'Công tắc bật / tắt',
    'Label':'Nhãn','Player':'Người chơi','Java 3D model':'Mô hình 3D Java','Item':'Vật phẩm',
    'Choose item…':'Chọn vật phẩm…','Plugin Packs…':'Gói plugin…','Choose 3D model…':'Chọn mô hình 3D…',
    'Map (KaizerCore)':'Bản đồ (KaizerCore)','Interactive Input (Java + Bedrock)':'Ô nhập liệu (Java + Bedrock)',
    'Crate Roulette Animation':'Chuyển động vòng quay','Test Spin':'Quay thử','Fit Frame':'Khớp khung',
    'Scrollable / 2D Map Viewport':'Vùng cuộn / bản đồ 2D','Assign elements inside box':'Gán thành phần vào khung',
    'Quick Navigation':'Điều hướng nhanh','Click / Submit Actions':'Hành động khi nhấn / gửi',
    'Bedrock 3D model':'Mô hình 3D Bedrock','Bedrock &amp; Hitbox':'Bedrock và vùng tương tác',
    'In group':'Trong nhóm','Edit group':'Sửa nhóm','Animated picture':'Ảnh động',
    'Add frames / GIF…':'Thêm khung hình / GIF…','Clear':'Xóa','Motion':'Chuyển động','Play':'Phát',
    'Hover and click motion are Java only (Bedrock shows the hover picture).':'Chuyển động rê chuột / nhấn chỉ có trên Java (Bedrock hiển thị ảnh rê chuột).',
    'Menu page':'Trang menu','Navigation &amp; Pagination':'Điều hướng và phân trang',
    'UI Flow…':'Sơ đồ liên kết…','Full screen':'Toàn màn hình','Opening':'Mở menu','Tips':'Gợi ý',
    'Show as':'Hiển thị dạng','Cursor &amp; in-game settings':'Con trỏ và cài đặt trong game',
    'Java cursor':'Con trỏ Java','Java hologram':'Hologram Java','Sounds':'Âm thanh',
    'Back to menu properties':'Về thuộc tính menu','Move together':'Di chuyển cùng nhau',
    'Align (to the selection box)':'Căn theo vùng chọn','Hide all':'Ẩn tất cả','Unlink':'Gỡ liên kết',
    'From':'Từ','Link type':'Loại liên kết','Existing button → Open menu':'Nút có sẵn → Mở menu',
    'Confirm flow (Button → Confirm → Yes / No)':'Luồng xác nhận (Nút → Xác nhận → Có / Không)',
    'Pagination (Next / Prev page)':'Phân trang (Tiếp / Trước)','Existing button → Back':'Nút có sẵn → Quay lại',
    'Create new styled button → Open menu':'Tạo nút mới → Mở menu','Button':'Nút bấm','Target':'Đích đến',
    'Apply Link':'Áp dụng liên kết','start from a template':'bắt đầu từ mẫu',
    'No MCP calls in this session yet.':'Chưa có thao tác MCP trong phiên này.',
    'Connect AI (MCP Live Bridge)':'Kết nối AI (MCP cục bộ)',
    'Bundled automatically on this PC. Requires Node.js 18+ in PATH.':'MCP đi kèm ứng dụng. Cần Node.js 18+ trong PATH.',
    'Open MCP Folder':'Mở thư mục MCP','Copy Config JSON':'Sao chép cấu hình JSON',
    'Recent AI Activity:':'Hoạt động AI gần đây:','Close':'Đóng',
    'Ready':'Sẵn sàng','No selection':'Chưa chọn thành phần','0 elements':'0 thành phần',
    'Untitled':'Chưa đặt tên','Untitled GUI':'GUI chưa đặt tên','Live':'Đồng bộ',
}
# Only exact text inside presentational tags; no option values, scripts or project model fields.
TAG = re.compile(r'(<(?:label|span|div|b|em|strong|p|button|legend|h[1-6]|li)\b[^<>]*>|</svg>)\s*([^<>{}\n]+?)\s*(?=<)', re.I)
def labels(s):
    def replace(m):
        v = m[2].strip()
        if v not in LABELS:
            return m[0]
        return m[1] + LABELS[v]
    return TAG.sub(replace, s)

def update(rel, fn):
    p = ROOT / rel
    old = p.read_text(encoding='utf-8')
    new = fn(old)
    if new != old:
        p.write_text(new, encoding='utf-8')
    return new

def swap(s, pairs):
    for old, new in pairs:
        if old not in s:
            raise RuntimeError('Expected pinned source fragment absent: ' + old)
        s = s.replace(old, new)
    return s

def html(s):
    s = labels(s)
    if 'css/dinohud-pro.css' not in s:
        s = swap(s, [('</head>', '  <link rel="stylesheet" href="css/dinohud-pro.css" />\n</head>'),
                     ('</body>', '  <script src="js/dinohud-pro.js"></script>\n</body>')])
    s = re.sub(r'(<span class="sb-item sb-brand">)[^<]*(</span>)',
               r'\g<1>DinoHUD Studio 0.3 · Tiếng Việt\2', s)
    return s

for p in ('ui/index.html','ui/gui.html'):
    update(p, html)

update('ui/js/shell.js', lambda s: swap(s, [
    ("$('#doc-title').textContent = name;", "$('#doc-title').textContent = !Doc.id() && name === 'Untitled' ? 'Chưa đặt tên' : name;"),
    ("$('#doc-tab-name').textContent = name;", "$('#doc-tab-name').textContent = !Doc.id() && name === 'Untitled' ? 'Chưa đặt tên' : name;"),
    ("$('#project-pane-name').textContent = name;", "$('#project-pane-name').textContent = !Doc.id() && name === 'Untitled' ? 'Chưa đặt tên' : name;"),
    ("'Unsaved changes'", "'Chưa lưu thay đổi'"), ("'Not saved yet'", "'Chưa lưu dự án'"),
    ("'All changes saved'", "'Đã lưu mọi thay đổi'"), ("'Saved' : 'Ready'", "'Đã lưu' : 'Sẵn sàng'"),
    ("let text = 'No selection';", "let text = 'Chưa chọn thành phần';"),
    ("elements selected", "thành phần được chọn"),
    ("App.showToast('New project'", "App.showToast('Đã tạo dự án mới'"),
]))
update('ui/js/guistudio/gs_shell.js', lambda s: swap(s, [
    ("$('#doc-title').textContent = Doc.name;", "$('#doc-title').textContent = !Doc.id && Doc.name === 'Untitled GUI' ? 'GUI chưa đặt tên' : Doc.name;"),
    ("tab.textContent = Doc.name;", "tab.textContent = !Doc.id && Doc.name === 'Untitled GUI' ? 'GUI chưa đặt tên' : Doc.name;"),
    ("'Unsaved changes'", "'Chưa lưu thay đổi'"), ("'Saved' : 'Ready'", "'Đã lưu' : 'Sẵn sàng'"),
    ("window.kzPrompt('GUI project name'", "window.kzPrompt('Tên dự án GUI'"),
    ("GS.toast('Saved'", "GS.toast('Đã lưu'"),
]))
update('ui/js/controls.js', labels)
update('ui/js/app.js', lambda s: swap(s, [("'0 elements'", "'0 thành phần'")]))
update('ui/js/guistudio/gs_editor.js', lambda s: labels(swap(s, [
    (": 'No selection';", ": 'Chưa chọn thành phần';"),
    ("No elements yet. Add one from the left toolbar, or ", "Chưa có thành phần. Thêm từ thanh công cụ bên trái hoặc "),
    ("element${n === 1 ? '' : 's'}", "thành phần"),
    ("group${ng === 1 ? '' : 's'}", "nhóm"),
    ("GS.toast('Copied')", "GS.toast('Đã sao chép')") if "GS.toast('Copied')" in s else (" : 'Copied');", " : 'Đã sao chép');"),
])))
update('ui/js/mcp_live.js', lambda s: labels(swap(s, [
    ("AI MCP Live Bridge — click to view config or recent AI actions", "MCP AI — xem cấu hình và hoạt động gần đây"),
    ("Live Bridge Active (", "Cầu nối cục bộ ("),
    ("Listening on <code>", "Địa chỉ cục bộ <code>"),
    ("AI edits appear live on the canvas with full Undo", "Chỉnh sửa AI hiện trực tiếp trên vùng thiết kế; hỗ trợ hoàn tác"),
    ("Client Configuration (", "Cấu hình ứng dụng AI ("),
    ("notify('Copied MCP config JSON')", "notify('Đã sao chép cấu hình MCP')"),
    ("Copy failed — select from box manually", "Không thể sao chép — hãy chọn nội dung thủ công"),
])))
# Copy separate style and runtime, leave identifiers/storage paths unchanged for existing projects.
shutil.copyfile(HERE/'dinohud-pro.css', ROOT/'ui/css/dinohud-pro.css')
shutil.copyfile(HERE/'dinohud-pro.js', ROOT/'ui/js/dinohud-pro.js')
conf = ROOT/'src-tauri/tauri.conf.json'
c = json.loads(conf.read_text(encoding='utf-8'))
c['version'] = '0.3.0'
conf.write_text(json.dumps(c, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
update('src-tauri/Cargo.toml', lambda s: swap(s, [('name = "kaizerhud"\nversion = "1.1.0"', 'name = "kaizerhud"\nversion = "0.3.0"')]))
update('src-tauri/Cargo.lock', lambda s: swap(s, [('name = "kaizerhud"\nversion = "1.1.0"', 'name = "kaizerhud"\nversion = "0.3.0"')]))
# Basic integrity checks, plus node --check and Rust tests in CI.
for p in ('ui/index.html','ui/gui.html'):
    t = (ROOT/p).read_text(encoding='utf-8')
    assert t.count('css/dinohud-pro.css') == 1
    assert t.count('js/dinohud-pro.js') == 1
assert not c['plugins']['updater']['endpoints'], 'Upstream updater must remain disabled'
assert not c['bundle']['createUpdaterArtifacts'], 'Do not sign with upstream key'
print('DinoHUD 0.3 UI and version applied. Existing project identifiers preserved.')
