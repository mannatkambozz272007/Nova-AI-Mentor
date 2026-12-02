import os
import sys
from backend.app import create_app
from backend.config import Config

def main():
    print("=" * 60)
    print("AI Guide — From AI User to AI Creator")
    print("Educational Platform for Students (Ages 13–18)")
    print("=" * 60)
    
    app = create_app()
    port = Config.PORT
    provider = Config.get_active_provider()
    
    print(f"Server running at: http://localhost:{port}")
    print(f"Active AI Provider: {provider.upper()}")
    if provider == "demo":
        print("Note: Running in safe Demo Simulator mode (No external API key needed).")
    print("=" * 60)
    
    app.run(host="0.0.0.0", port=port, debug=Config.DEBUG)

if __name__ == "__main__":
    main()
