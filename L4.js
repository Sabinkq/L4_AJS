// Callback
const https = require("https");

function getDataCallback(url, callback) {
    https.get(url, (response) => {
        let data = "";

        response.on("data", (chunk) => {
            data += chunk;
        });

        response.on("end", () => {
            callback(null, JSON.parse(data));
        });

    }).on("error", (error) => {
        callback(error);
    });
}


function getPosts() {
    getDataCallback(
        "https://jsonplaceholder.typicode.com/posts",
        (error, posts) => {
            if (error) {
                console.error(error);
                return;
            }

            const sortedPosts = posts.sort(
                (a, b) => b.title.length - a.title.length
            );

            console.log(sortedPosts);
        }
    );
}

function getComments() {
    getDataCallback(
        "https://jsonplaceholder.typicode.com/comments",
        (error, comments) => {
            if (error) {
                console.error(error);
                return;
            }

            const sortedComments = comments.sort(
                (a, b) => a.name.localeCompare(b.name)
            );

            console.log(sortedComments);
        }
    );
}


// Promise
function getDataPromise(url) {
    return fetch(url)
        .then((response) => response.json());
}

function getUsersFields() {
    getDataPromise(
        "https://jsonplaceholder.typicode.com/users"
    )
    .then((users) => {
        let result = users.map((user) => ({
            id: user.id,
            name: user.name,
            username: user.username,
            email: user.email,
            phone: user.phone
        }));

        console.log(result);
    });
}

function getIncompleteTodos() {
    getDataPromise(
        "https://jsonplaceholder.typicode.com/todos"
    )
    .then((todos) => {
        let result = todos.filter(
            (todo) => !todo.completed
        );

        console.log(result);
    });
}


// async/await
async function getPostsAsync() {
    const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts"
    );

    const posts = await response.json();

    let result = posts.sort(
        (a, b) => b.title.length - a.title.length
    );

    console.log(result);
}

async function getCommentsAsync() {
    const response = await fetch(
        "https://jsonplaceholder.typicode.com/comments"
    );

    const comments = await response.json();

    let result = comments.sort(
        (a, b) => a.name.localeCompare(b.name)
    );

    console.log(result);
}

async function getUsersAsync() {
    const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
    );

    const users = await response.json();

    let result = users.map((user) => ({
        id: user.id,
        name: user.name,
        username: user.username,
        email: user.email,
        phone: user.phone
    }));

    console.log(result);
}

async function getIncompleteAsync() {
    const response = await fetch(
        "https://jsonplaceholder.typicode.com/todos"
    );

    const todos = await response.json();

    let result = todos.filter(
        (todo) => !todo.completed
    );

    console.log(result);
}
