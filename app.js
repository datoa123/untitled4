const express = require('express');
const bodyParser = require('body-parser');
const ejs = require("ejs");
const _ = require('lodash');

const homeStartingContent = "lucus vel facilisis volutpat est velit bla bvaaadwad ghawsidjuwad asdjasdahghasdh asdhasud grthifadad awd gjitjmjghkmkbnmb dnaosdnanfglnbfokoad "
const aboutContent = "Hac havitasse platea dictumst vestibulum rhoncus est pellentesque bla bvaaadwad ghawsidjuwad asdjasdahghasdh asdhasud grthifadad awd gjitjmjghkmkbnmb dnaosdnanfglnbfokoad"
const contactContent = "Scelerisque eleifend donec pretium vulputate sapien. Rhoncus urna neque bla bvaaadwad ghawsidjuwad asdjasdahghasdh asdhasud grthifadad awd gjitjmjghkmkbnmb dnaosdnanfglnbfokoad"

const posts = [];

const app = express();

app.set('view engine', "ejs");

app.use(bodyParser.urlencoded({extended: true}));
app.use(express.static("public"));

app.get('/home', (req, res) => {
    res.render("home", {
        startingContent: homeStartingContent,
        posts: posts
    });
})

app.get('/posts/:postName', (req, res) => {
    const requestedTitle = _.lowerCase(req.params.postName);

    posts.forEach(post => {
        const storedTitle = _.lowerCase(post.title);


        if (storedTitle ===requestedTitle) {
            res.render("post", {
                title: post.title,
                content: post.body
            })
        }
    })

});

app.get('/about', (req, res) => {
    res.render("about", {startingContent: aboutContent});
})

app.get('/contact', (req, res) => {
    res.render("contact", {startingContent: contactContent});
})

app.get('/compose', (req, res) => {
    res.render("compose");
})

app.post('/compose', (req, res) => {
    const post = {
        title: req.body.postTitle,
        body: req.body.postBody
    }

    posts.push(post);
    res.redirect(`/home`);
})

app.listen(3000, function () {
    console.log("Server is running on port 3000");
});