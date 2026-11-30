# scripts/build_home.py
import os
import re

def build():
    root = "d:/duolism"
    bak_path = os.path.join(root, "index.html.bak")
    with open(bak_path, "r", encoding="utf-8") as f:
        bak = f.read()

    # 1. Extract font faces from bak
    font_faces = ""
    for m in re.finditer(r'@font-face\s*\{[^}]*\}', bak):
        font_faces += "      " + m.group(0).strip() + "\n"

    # 2. Extract Three.js procedural robot code from bak
    p_three_start = bak.find('/* ==================== THREE.JS ROBOT SCENE ==================== */')
    p_three_anim = bak.find('function animate() {', p_three_start)
    three_scene_setup = bak[p_three_start:p_three_anim]

    # Prepend process variables needed by animate
    proc_vars = """
      let processStepIdx = 0;
      let targetProcessYaw = 0;
      let smoothProcessYaw = 0;
      let processUserLocked = false;
"""
    three_scene_setup = proc_vars + three_scene_setup

    # Replace updateScrollAnchors in three_scene_setup so it doesn't look for removed #product/#process/#reviews
    old_anchors_pattern = r'function updateScrollAnchors\(\)\s*\{[\s\S]*?updateScrollAnchors\(\);'
    new_anchors_code = """function updateScrollAnchors() {
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        scrollAnchors = [
          0,
          maxScroll * 0.22,
          maxScroll * 0.48,
          maxScroll * 0.78,
          maxScroll
        ];
      }
      updateScrollAnchors();"""
    three_scene_setup = re.sub(old_anchors_pattern, new_anchors_code, three_scene_setup)

    # 3. Extract animate function body
    p_script_end = bak.find('</script>', p_three_anim)
    three_animate_code = bak[p_three_anim:p_script_end]

    # Remove old setProcessStep block from three_animate_code
    old_process_pattern = r'// Auto-sync active Process step[\s\S]*?if \(autoStep !== processStepIdx\) setProcessStep\(autoStep, false\);\s*\}'
    three_animate_code = re.sub(old_process_pattern, '', three_animate_code)

    template_path = os.path.join(root, "scripts", "home_template.html")
    with open(template_path, "r", encoding="utf-8") as f:
        tpl = f.read()

    html = tpl.replace("__FONT_FACES__", font_faces)
    html = html.replace("__THREE_SCENE_SETUP__", three_scene_setup)
    html = html.replace("__THREE_ANIMATE_CODE__", three_animate_code)

    out_path = os.path.join(root, "index.html")
    with open(out_path, "w", encoding="utf-8") as f:
        f.write(html)
    print("Successfully built index.html! Size:", len(html), "bytes")

if __name__ == "__main__":
    build()
