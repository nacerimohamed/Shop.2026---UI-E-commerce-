export default function BlogCard({ post }) {
  return (
    <div className="bg-gray-900 p-6 rounded-xl">
      <h3 className="font-bold text-xl">{post.title}</h3>
      <p className="text-gray-500 text-sm">{post.date}</p>
      <p className="mt-2 text-gray-300">{post.excerpt}</p>
    </div>
  );
}
