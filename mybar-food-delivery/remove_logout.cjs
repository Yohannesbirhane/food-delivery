const fs = require('fs');
let code = fs.readFileSync('src/pages/customer/Dashboard.jsx', 'utf8');

code = code.replace(/<button className="sidebar-link logout" onClick=\{handleLogout\}>[\s\S]*?<\/button>/, '');

fs.writeFileSync('src/pages/customer/Dashboard.jsx', code, 'utf8');
console.log('Removed logout button');
