export function fetchPosts() {
    return fetch("https://jsonplaceholder.typicode.com/posts")
        .then(response => {
            if (!response.ok) {
                throw new Error("HTTP Error: " + response.status);
            }

            return response.json();
        });
}