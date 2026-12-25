//  capturing the element and displaying the message
export function showLoading() {
    const status = document.getElementById("status");
    status.textContent = "Loading posts...";
}
// in case of error the error function converts the text into error message 
export function showError(error){
    const status = document.getElementById("status");
    status.textContent = error.message;
}
// displaying posts
export function renderposts(posts){
    // main container captured and cleared its content
    const container = document.getElementById("posts-container");
container.textContent = "";
// putting the data in out of the the container we just cleared
for (const post of posts) {
    // post element creation
    const postElement = document.createElement("div");
    // post title
    const titleElement = document.createElement("h2");
    //post body
    const bodyElement = document.createElement("p");
    // giving title 
    titleElement.textContent = post.title;
    // giving body
    bodyElement.textContent = post.body;
    //making title tag a child tag of post
    postElement.appendChild(titleElement);
    //making body tag a child tag of post
    postElement.appendChild(bodyElement);
    // making post a child tag of the posts container
    container.appendChild(postElement);
}
}