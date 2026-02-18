# Portfolio — Quick Preview

Open `index.html` in a browser to view the portfolio page. For local development with nicer URLs, run a simple HTTP server from the project folder.

Examples:

Windows (PowerShell):

```powershell
cd "c:\Users\Student\Videos\tatoy"
# If you have the `py` launcher (common on Windows):
py -m http.server 8000

# If `python` is available on your PATH instead, you can use:
python -m http.server 8000

# then open http://localhost:8000 in your browser
```

Troubleshooting:

- If `python` returns "not found" but `py` works, use the `py` command as shown above.
- If neither `py` nor `python` work, install Python from https://python.org and enable the "Add Python to PATH" option during installation.
- If the server starts but you can't reach the page, check your firewall or try a different port: `py -m http.server 9000`.

Notes:

- This is a minimal, static portfolio scaffold (HTML/CSS/JS).
- Replace placeholder text and links with your real content and projects.
