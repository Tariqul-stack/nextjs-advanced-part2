const getPosts = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  return res.json();
};

const PostsPage = async () => {
  //   const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  //   const posts = await res.json();

  const posts = await getPosts();
  return (
    <div>
      <h2>Posts are coming soon: {posts.length}</h2>
    </div>
  );
};

export default PostsPage;
