* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: linear-gradient(135deg, #141e30, #243b55);
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 20px;
}

.container {
    background: white;
    width: 100%;
    max-width: 380px;
    padding: 35px 25px;
    text-align: center;
    border-radius: 25px;
    box-shadow: 0 10px 30px #0005;
}

.emoji {
    font-size: 55px;
    margin-bottom: 20px;
}

h1 {
    color: #243b55;
    font-size: 26px;
    margin-bottom: 15px;
}

p {
    color: #555;
    margin-bottom: 18px;
    line-height: 1.6;
}

.message {
    font-size: 15px;
}

button {
    background: #168c60;
    color: white;
    border: none;
    padding: 14px 20px;
    border-radius: 30px;
    font-size: 15px;
    font-weight: bold;
    cursor: pointer;
    width: 100%;
    margin-top: 12px;
}

button:hover {
    background: #096b46;
}

.popup {
    display: none;
    margin-top: 25px;
    padding: 20px;
    background: #f1f5f3;
    border-radius: 18px;
}

.popup h3 {
    color: #243b55;
    margin-bottom: 12px;
}

.close {
    background: #555;
}

.footer {
    margin-top: 25px;
    font-size: 13px;
}
