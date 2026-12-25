import { fetchPosts} from "./api.js";
import { showLoading } from "./render.js";
import { showError } from "./render.js";
import { renderposts } from "./render.js";
//calling to display the loadings
showLoading();

fetchPosts()
    .then(posts => {
        renderposts(posts)
    })
    .catch(error => {
        showError(error)
    });