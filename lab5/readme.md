#project setup
1. create two folder frontend and backend 
go to frontend `cd frontend`
~type `npm create vite@latest`
~press 'Y' if asked to install
~enter '.' in project name
~select 'react' as framework from arrow key
~'javascript from variant by arrow key
~select ESLint by arrow key
~select yes and press enter
3. aetup talwind in react project
-install talwind by `npm install tailwindcss @tailwindcss/vite`
`update vite.config.js as below image
![alt text](image-1.png)
-add `@import "tailwindcss";` top of index.css 
-remove all contents of index,css then write 
`@import "tailwindcss";` top of index.css 



in react style can be added into html by className beacause class is a pre-defined keyqword in react 
when js function returns directly html content,called components
1.start with capital letter
2.it must return html 
3.must be closed at the calling time 
4.it can be used anywhere anytime