#express
1. create project folder 
2. go to project and open terminal
3. execute 'npm init -y'
4. install 'npm i nodemon -d'
5. install 'npm i express'
6. open package.json
       a.change 'type module'
       b.update script{
        "start":"nodemon prg1.js
       }
7. create prg1.js in folder 
8. add foldername//node_modules in .gitignore  
send-send method is used to rever back contents to the client it may be html, json,html file,plain text. we can also add status code with status functions it can be chain with send function     
map-this function is used to iterate any array it must return new array 
```
array.map(item)=>{
    return
}
array.map((item)=>())
```
in first we have to use explicit return keyword whereas in syntax 2 does not required
exclude number of property from any json object
search-to search any item in json array will use find method it will return null on unsuccessful or object on successfull
