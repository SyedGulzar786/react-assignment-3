const PostCard = ({ post }) => {
    // console.log(post);  
    return (
        <div className="col-lg-3 mb-3">
            <div className="border border-2 rounded p-3 h-100">
                <h5>{post.title}</h5>
                <p>{post.body}</p>
            </div>
        </div>
    )
}

export default PostCard 