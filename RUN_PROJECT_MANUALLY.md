# 🚀 How to Run MelodyMind Project Manually

## Step-by-Step Guide

### Step 1: Open Command Prompt / Terminal

**Windows:**
1. Press `Win + R` on your keyboard
2. Type `cmd` and press Enter
3. A black window will open (Command Prompt)

**Mac:**
1. Press `Cmd + Space`
2. Type `terminal` and press Enter

**Linux:**
1. Press `Ctrl + Alt + T`

---

### Step 2: Navigate to Project Folder

Type this command and press Enter:

```bash
cd E:\Project\MelodyMind\melodymind
```

**Note:** If your project is in a different location, replace the path above with your actual path.

To verify you're in the right folder, type:
```bash
dir
```
(Windows) or
```bash
ls
```
(Mac/Linux)

You should see files like `app.py`, `requirements.txt`, etc.

---

### Step 3: Check Python Installation

Type this command:
```bash
python --version
```

You should see something like:
```
Python 3.8.0
```
or
```
Python 3.13.0
```

**If you get an error:**
- Python is not installed
- Download from: https://www.python.org/downloads/
- Install and try again

---

### Step 4: Install Required Packages

Copy and paste this command:

```bash
pip install flask werkzeug librosa scikit-learn numpy flask-socketio python-socketio eventlet
```

Press Enter and wait. You'll see packages being downloaded and installed.

**This will take 2-5 minutes.**

You'll see messages like:
```
Collecting flask...
Downloading flask-3.1.3...
Successfully installed flask-3.1.3 ...
```

---

### Step 5: Run the Application

Type this command:

```bash
python app.py
```

Press Enter.

You should see output like:
```
Upload folder: E:\Project\MelodyMind\melodymind\static\uploads
 * Serving Flask app 'app'
 * Debug mode: on
 * Running on http://127.0.0.1:5000
 * Running on http://0.0.0.0:5000
Press CTRL+C to quit
```

**✅ The server is now running!**

---

### Step 6: Open in Browser

1. Open your web browser (Chrome, Firefox, Edge, Safari)
2. In the address bar, type:
   ```
   http://localhost:5000
   ```
3. Press Enter

**You should see the MelodyMind home page!**

---

## 🎉 You're Done!

The application is now running. You can:
- Upload songs
- Play music
- Use the equalizer
- Try the virtual piano
- Create jam sessions

---

## 🛑 How to Stop the Server

When you're done:
1. Go back to the Command Prompt/Terminal window
2. Press `Ctrl + C`
3. The server will stop

---

## 🔄 How to Run Again Later

Next time you want to run the project:

1. Open Command Prompt/Terminal
2. Navigate to folder:
   ```bash
   cd E:\Project\MelodyMind\melodymind
   ```
3. Run the app:
   ```bash
   python app.py
   ```
4. Open browser: http://localhost:5000

**That's it!** No need to install packages again.

---

## 📱 Access from Other Devices (Same WiFi)

### Find Your IP Address:

**Windows:**
```bash
ipconfig
```
Look for "IPv4 Address" (e.g., 192.168.1.100)

**Mac/Linux:**
```bash
ifconfig
```
Look for "inet" address (e.g., 192.168.1.100)

### Access from Another Device:

1. Make sure both devices are on the same WiFi
2. On the other device, open browser
3. Go to: `http://[Your IP]:5000`
4. Example: `http://192.168.1.100:5000`

---

## ❌ Troubleshooting

### Problem: "python is not recognized"

**Solution:**
- Python is not installed or not in PATH
- Download Python from: https://python.org
- During installation, check "Add Python to PATH"
- Restart Command Prompt and try again

---

### Problem: "No module named 'flask'"

**Solution:**
```bash
pip install flask werkzeug librosa scikit-learn numpy flask-socketio python-socketio eventlet
```

---

### Problem: "Port 5000 is already in use"

**Solution 1:** Stop the existing process
- Windows: Open Task Manager → Find Python → End Task
- Mac/Linux: 
  ```bash
  lsof -ti:5000 | xargs kill -9
  ```

**Solution 2:** Use a different port
- Edit `app.py`
- Change the last line from:
  ```python
  socketio.run(app, debug=True, port=5000, host='0.0.0.0')
  ```
  to:
  ```python
  socketio.run(app, debug=True, port=5001, host='0.0.0.0')
  ```
- Then access: http://localhost:5001

---

### Problem: "Permission denied" (Mac/Linux)

**Solution:**
```bash
sudo python app.py
```
Enter your password when prompted.

---

### Problem: Can't access from other devices

**Solution:**
1. Check firewall settings
2. Windows: Allow Python through Windows Firewall
3. Mac: System Preferences → Security → Firewall → Allow Python
4. Linux: `sudo ufw allow 5000`

---

## 📋 Quick Reference

### Essential Commands:

```bash
# Navigate to project
cd E:\Project\MelodyMind\melodymind

# Check Python version
python --version

# Install packages
pip install flask werkzeug librosa scikit-learn numpy flask-socketio python-socketio eventlet

# Run the app
python app.py

# Stop the app
Ctrl + C

# Find your IP (Windows)
ipconfig

# Find your IP (Mac/Linux)
ifconfig
```

---

## 🎯 First Time Setup Checklist

- [ ] Python installed (3.8 or higher)
- [ ] Navigated to project folder
- [ ] Installed all packages
- [ ] Run `python app.py`
- [ ] Opened http://localhost:5000 in browser
- [ ] Uploaded a test song
- [ ] Played music successfully

---

## 📁 Project Structure

```
melodymind/
├── app.py                 ← Main file to run
├── database.py
├── requirements.txt       ← List of packages
├── models/
│   ├── genre_detector.py
│   └── recommender.py
├── static/
│   ├── css/
│   ├── js/
│   └── uploads/          ← Songs stored here
├── templates/
│   └── *.html
└── melodymind.db         ← Database (created automatically)
```

---

## 💡 Tips

1. **Keep Terminal Open**: Don't close the Command Prompt/Terminal while using the app
2. **One Instance**: Only run one instance of the app at a time
3. **Save Work**: Songs are saved in `static/uploads/` folder
4. **Database**: `melodymind.db` stores all your data
5. **Logs**: Check terminal for any error messages

---

## 🆘 Need More Help?

Check these files:
- `START_HERE.md` - Quick start guide
- `HOW_TO_RUN.md` - Detailed instructions
- `QUICK_START.md` - Feature guide
- `README.md` - Full documentation

---

## 🎵 Enjoy MelodyMind!

You're all set! Start uploading songs and enjoy your music experience.
