// Reference: Project3 & previous class demos
const express = require("express");
const nunjucks = require("nunjucks");

const app = express();

app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

nunjucks.configure("views", {
  autoescape: true,
  express: app,
});
app.set("view engine", "njk");

// RESPONSES - APP.GETs
// response render always goes inside an app.get / app.post
app.get('/',(request, response)=>{
  response.render('home.njk', {serverData: 'this is text from my server!!!'})
});

// for every new njk file, we need a new app.get
app.get('/countdown', (request, response)=>{
  response.render('countdown.njk');
});

// rendering greenhouse.njk
app.get('/greenhouse', (request, response)=>{
  response.render('greenhouse.njk');
});

// from project3
app.post('/greenhouse', (request, response)=>{
});

// Always go LAST!!!
// app.listen is now listening for requests ~ Eventlistener
app.listen(3060, '0.0.0.0', ()=>{
  // to run the server:
  // 1. make sure location is in the correct folder
  // 2/ in terminal, use the starting command: node --watch server.js
  console.log('http://localhost:3060')
});
