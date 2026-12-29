from flask import Flask, request, render_template_string

app = Flask(__name__)


# RG-APP-031: Server-Side Template Injection (SSTI) via render_template_string (CWE-1336)
@app.route("/preview-badge")
def preview_badge():
    display_name = request.args.get("name", "Guest")
    template = f"<div class='badge'>Hello {display_name}</div>"
    return render_template_string(template)
