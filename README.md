# Personal Portfolio — Francis Philip B. Conguis

A responsive static personal portfolio website built with HTML, CSS, and JavaScript, hosted on an **AWS EC2 Windows Server** instance using **Internet Information Services (IIS)**.

**Live Website:** http://13.229.59.117/

## About

Created for **Francis Philip B. Conguis**, a BSIT student majoring in Data Science at the **Polytechnic University of the Philippines (PUP)**, highlighting skills in Python, Java, Pandas, Google Colab, and cloud/web server administration.

## Features

- **Responsive Layout** — Adapts cleanly across desktop, tablet, and mobile screens.
- **Dark & Light Mode** — Built-in theme toggle with preference saved in `localStorage`.
- **Structured Portfolio Sections** — Hero with Python/Pandas profile card, About Me, Technical Skills, Featured Projects, Education timeline, and Contact form.
- **Static & Lightweight** — Pure HTML, CSS, and vanilla JavaScript with no build step required.

## Project Structure

```text
Personal Website/
├── index.html   # Main portfolio page
├── styles.css   # Responsive styling and dark/light themes
├── script.js    # Theme toggle, mobile navigation, and form handling
└── README.md    # Project documentation
```

## Run Locally

1. Clone or download this repository:
   ```bash
   git clone https://github.com/francisconguis/personal-website.git
   ```
2. Open `index.html` directly in any modern web browser.

## Deploy on AWS EC2 (Windows Server + IIS)

1. **Allow HTTP Traffic**: In your EC2 instance's **Security Group**, add an inbound rule for **HTTP (Port 80)** from `0.0.0.0/0`.
2. **Connect via RDP**: Sign in to your Windows Server EC2 instance using Remote Desktop.
3. **Install IIS** (PowerShell as Administrator):
   ```powershell
   Install-WindowsFeature -Name Web-Server -IncludeManagementTools
   ```
4. **Deploy the Website Files** (PowerShell as Administrator):
   ```powershell
   Invoke-WebRequest -Uri "https://github.com/francisconguis/personal-website/archive/refs/heads/main.zip" -OutFile "C:\site.zip"
   Expand-Archive -Path "C:\site.zip" -DestinationPath "C:\site" -Force
   Remove-Item "C:\inetpub\wwwroot\iisstart.htm" -ErrorAction SilentlyContinue
   Copy-Item "C:\site\personal-website-main\*" -Destination "C:\inetpub\wwwroot\" -Recurse -Force
   ```
5. Open http://13.229.59.117/ in your browser to view the live portfolio.

## Author

**Francis Philip B. Conguis**  
BSIT Major in Data Science — Polytechnic University of the Philippines (PUP)
