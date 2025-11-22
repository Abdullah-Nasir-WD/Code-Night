console.log("Hello World");

const user = localStorage.getItem("loggedInUser");
if(!user) window.location.href = "login.html";

// DARK MODE
if(localStorage.getItem("theme") === "dark"){
    document.body.classList.add("dark-mode");
    document.getElementById("themeToggle").checked = true;
}
function toggleTheme(){
    document.body.classList.toggle("dark-mode");
    localStorage.setItem("theme", document.body.classList.contains("dark-mode")?"dark":"light");
}

// LOAD POSTS
loadPosts();

function loadPosts(){
    const postsDiv = document.getElementById("posts");
    postsDiv.innerHTML = "";
    const posts = JSON.parse(localStorage.getItem("posts")) || [];
    const userReacts = JSON.parse(localStorage.getItem("userReacts")) || {};
    const user = localStorage.getItem("loggedInUser");


    posts.reverse().forEach(post => {
        postsDiv.innerHTML += generateCard(post, (userReacts[user] ? userReacts[user][post.id] : null));
    });
}

// CARD TEMPLATE
function generateCard(post, userReaction){
    return `
    <div class="card post-card p-3" data-id="${post.id}">
        <h5>${post.user}</h5>
        <p>${post.text}</p>
        ${post.image ? `<img src="${post.image}" class="post-img mb-2">` : ""}

        <div>
            <span class="reaction-btn ${userReaction==='like'?'active':''}" onclick="react('${post.id}','like')">👍</span>
            <span class="reaction-btn ${userReaction==='love'?'active':''}" onclick="react('${post.id}','love')">❤️</span>
            <span class="reaction-btn ${userReaction==='haha'?'active':''}" onclick="react('${post.id}','haha')">😂</span>
            <span class="reaction-btn ${userReaction==='angry'?'active':''}" onclick="react('${post.id}','angry')">😡</span>
        </div>

        <p class="mt-2 text-secondary">
            👍 ${post.reactions.like} · ❤️ ${post.reactions.love} · 😂 ${post.reactions.haha} · 😡 ${post.reactions.angry}
        </p>

        ${post.user === user ? `<button class="btn btn-danger btn-delete" onclick="deletePost('${post.id}')">Delete</button>` : ""}
    </div>`;
}

// REACTIONS
function react(postId, type){
    const user = localStorage.getItem("loggedInUser");  // current user
    const posts = JSON.parse(localStorage.getItem("posts")) || [];
    const userReacts = JSON.parse(localStorage.getItem("userReacts")) || {};

    // ensure user object exists
    if(!userReacts[user]) userReacts[user] = {};

    const post = posts.find(p => p.id == postId);
    if(!post) return;

    // previous reaction from THIS user only
    const prev = userReacts[user][postId];
    if(prev){
        post.reactions[prev]--;
    }

    // add new reaction
    post.reactions[type]++;
    userReacts[user][postId] = type;

    // save
    localStorage.setItem("posts", JSON.stringify(posts));
    localStorage.setItem("userReacts", JSON.stringify(userReacts));

    loadPosts();
}

// DELETE POST
function deletePost(id){
    Swal.fire({
        title: "Delete Post?",
        icon:"warning",
        showCancelButton:true,
        confirmButtonText:"Delete",
        cancelButtonText:"Cancel"
    }).then(res=>{
        if(res.isConfirmed){
            let posts = JSON.parse(localStorage.getItem("posts")) || [];
            posts = posts.filter(p=>p.id!=id);
            localStorage.setItem("posts", JSON.stringify(posts));

            // remove reactions for this post
            let userReacts = JSON.parse(localStorage.getItem("userReacts")) || {};
            delete userReacts[id];
            localStorage.setItem("userReacts", JSON.stringify(userReacts));

            loadPosts();
            Swal.fire("Deleted","Your post is removed","success");
        }
    });
}

// SEARCH
function filterPosts(){
    let text = document.getElementById("searchBox").value.toLowerCase();
    document.querySelectorAll(".post-card").forEach(card=>{
        card.style.display = card.innerText.toLowerCase().includes(text) ? "block":"none";
    });
}

// NAVIGATION
function goToAddPost(){ window.location.href="post.html"; }
function logout(){
    Swal.fire({
        title:"Logout?",
        icon:"warning",
        showCancelButton:true,
        confirmButtonText:"Yes",
        cancelButtonText:"Cancel"
    }).then(res=>{
        if(res.isConfirmed){
            localStorage.removeItem("loggedInUser");
            window.location.href="./login.html";
        }
    });
}