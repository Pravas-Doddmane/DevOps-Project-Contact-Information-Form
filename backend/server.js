const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "../frontend")));

// Route
app.post("/submit", (req, res) => {

    const {
        name,
        gender,
        dob,
        address,
        phone,
        category,
        education,
        degreeName
    } = req.body;

    res.send(`
    <!DOCTYPE html>
    <html>
    <head>
        <title>Submitted Details</title>

        <style>
            body{
                font-family: Arial, sans-serif;
                background: linear-gradient(135deg, #667eea, #764ba2);
                min-height: 100vh;
                display:flex;
                justify-content:center;
                align-items:center;
                margin:0;
                padding:20px;
            }

            .card{
                width:420px;
                background:white;
                border-radius:15px;
                padding:30px;
                box-shadow:0 10px 25px rgba(0,0,0,0.3);
                animation: fadeIn 0.7s ease;
            }

            h2{
                text-align:center;
                color:#333;
                margin-bottom:25px;
            }

            .row{
                margin-bottom:15px;
                padding:10px;
                border-radius:8px;
                background:#f4f4f4;
            }

            .label{
                font-weight:bold;
                color:#555;
            }

            .value{
                margin-top:5px;
                color:#222;
                word-wrap: break-word;
            }

            .btn{
                margin-top:20px;
                width:100%;
                padding:12px;
                border:none;
                border-radius:8px;
                background:#667eea;
                color:white;
                font-size:16px;
                cursor:pointer;
            }

            .btn:hover{
                background:#5a67d8;
            }

            @keyframes fadeIn{
                from{
                    opacity:0;
                    transform:translateY(20px);
                }
                to{
                    opacity:1;
                    transform:translateY(0);
                }
            }
        </style>
    </head>

    <body>

        <div class="card">

            <h2>Submitted Information</h2>

            <div class="row">
                <div class="label">Name</div>
                <div class="value">${name}</div>
            </div>

            <div class="row">
                <div class="label">Gender</div>
                <div class="value">${gender}</div>
            </div>

            <div class="row">
                <div class="label">Date of Birth</div>
                <div class="value">${dob}</div>
            </div>

            <div class="row">
                <div class="label">Address</div>
                <div class="value">${address}</div>
            </div>

            <div class="row">
                <div class="label">Phone Number</div>
                <div class="value">${phone}</div>
            </div>

            <div class="row">
                <div class="label">Category</div>
                <div class="value">${category}</div>
            </div>

            <div class="row">
                <div class="label">Highest Education</div>
                <div class="value">
                    ${education}
                    ${education === "Degree" ? ` - ${degreeName}` : ""}
                </div>
            </div>

            <button class="btn" onclick="window.history.back()">
                Go Back
            </button>

        </div>

    </body>
    </html>
    `);
});

// Start server
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});