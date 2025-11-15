import PostCard from "./PostCard"

const UserCard = ({ user: { name, username, email, phone, company,id }, posts }) => {
    // console.log(user);
    return (
        <div className="userCard">
            <section>
                <h3 className="mt-5">{username}</h3>

                <div className="profile d-flex gap-3">
                    <div className="personalProfile">
                        <p className="fs-5 mb-0">name: <span className="fs-6">{name}</span></p>
                        <p className="fs-5">email: <span className="fs-6">{email}</span></p>
                    </div>
                    <div className="workProfile">
                        <p className="fs-5 mb-0">work Place: <span className="fs-6">{company.name}</span></p>
                        <p className="fs-5">Contact: <span className="fs-6">{phone}</span></p>
                    </div>
                </div>

            </section>
            <section>
                <div className="posts row">
                    {posts.filter(post=>post.userId == id).map(post => <PostCard post={post} key={post.id} />)}
                </div>
            </section>

        </div>
    )
}

export default UserCard