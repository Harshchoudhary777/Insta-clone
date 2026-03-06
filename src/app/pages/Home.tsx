import { Stories } from "../components/Stories";
import { Post } from "../components/Post";
import { Sidebar } from "../components/Sidebar";
import { posts } from "../data/mockData";

export default function Home() {
  return (
    <div className="pt-[50px] md:pt-[60px] pb-[50px] md:pb-0">
      <div className="max-w-[1200px] mx-auto px-4">
        <div className="flex gap-8">
          {/* Feed */}
          <main className="flex-1 max-w-[630px] mx-auto md:mx-0 pt-6">
            <Stories />
            
            {/* Posts */}
            <div>
              {posts.map((post) => (
                <Post
                  key={post.id}
                  id={post.id}
                  username={post.username}
                  userAvatar={post.userAvatar}
                  images={post.images}
                  likes={post.likes}
                  caption={post.caption}
                  location={post.location}
                  timeAgo={post.timeAgo}
                  comments={post.comments}
                />
              ))}
            </div>
          </main>

          {/* Sidebar */}
          <Sidebar />
        </div>
      </div>
    </div>
  );
}
