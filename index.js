// const express = require('express');
// const user = require('./MOCK_DATA.json');

// const app = express();
// const PORT = 8000;

// // routes
// app.get('/api/user', (req, res) => {
//     return res.json(user);
// });

// app.get("/user", (req, res) => {
//     const html = `
//         <ul>
//             ${user.map(u => `<li>${u.first_name}</li>`).join("")}
//         </ul>
//     `;
//     res.send(html);
// });

// app.listen(PORT, () => console.log(`Server started at port: ${PORT}`));


const data=require("./myinfo.json");
console.log(data.language[1]);