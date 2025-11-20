const knowledgeBase = {
  platformInfo: {
    name: "Blogger",
    tagline: "Your personal space to create and share stories",
    description: "A modern blogging platform where you can write, publish, and discover amazing content from our community."
  },

  features: {
    authentication: {
      userQuestion: ["how do i sign up", "how to create account", "how to login", "can't login", "sign in", "register"],
      response: `To get started with Blogger:

**Creating an account:**
- Click the "Sign Up" button in the top-right corner
- Enter your email address and create a secure password
- Click "Create Account" and you're in!

**Logging in:**
- Click "Login" in the top navigation
- Enter your registered email and password
- You'll be automatically logged in for 24 hours

Don't worry - your password is securely encrypted and we never share your information. 🔒`
    },

    createBlog: {
      userQuestion: ["how to create blog", "how to write post", "how do i publish", "create new blog", "write blog", "make a post"],
      response: `Creating a blog post is super easy! Here's how:

1. Make sure you're logged in (see the user icon in top-right)
2. Click on "Create" in the navigation bar
3. Write your blog title in the first field
4. Add your content in the text area below
5. Click "Publish" when you're ready to share with the world!

**Tips:**
- Write engaging titles to attract readers
- Take your time - there's no rush!
- You can always edit or delete your blog later

Your blog will be instantly visible to everyone on the platform. ✨`
    },

    viewBlogs: {
      userQuestion: ["how to view blogs", "where are blogs", "see all posts", "read blogs", "find blogs", "explore"],
      response: `You can explore all blogs right from the home page!

**To view blogs:**
- Navigate to "Home" or "Explore" from the top menu
- Scroll through the feed to see all published blogs
- Click on any blog card to read the full content
- No login required - blogs are public for everyone to enjoy!

Each blog shows:
- The title and preview
- Author's name
- When it was published

Happy reading! 📚`
    },

    editBlog: {
      userQuestion: ["how to edit blog", "update my blog", "change blog post", "modify blog", "edit post"],
      response: `You can edit your own blog posts anytime! Here's how:

1. Go to your blog post (from the home feed or your profile)
2. Look for the "Edit" button (only visible on YOUR posts)
3. Make your changes to the title or content
4. Click "Update" to save your changes

**Important:**
- You can only edit blogs that YOU created
- Other users' blogs will show a "View only" mode
- Your edits are saved immediately and visible to everyone

Need to make changes? Go ahead! ✏️`
    },

    deleteBlog: {
      userQuestion: ["how to delete blog", "remove my blog", "delete post", "remove post"],
      response: `To delete one of your blog posts:

1. Navigate to the blog you want to delete
2. Click the "Delete" button (only visible on YOUR posts)
3. Confirm you want to delete (this can't be undone!)

**Remember:**
- Only you can delete your own blogs
- Deletion is permanent - the blog will be gone forever
- Consider editing instead if you just want to make changes

Think carefully before deleting! 🗑️`
    },

    aiAssistant: {
      userQuestion: ["what can you do", "how does ai work", "what is this chat", "help me", "who are you"],
      response: `Hi! I'm your Blogger Assistant 👋

I'm here to help you with anything related to this platform! You can ask me:

✓ How to create, edit, or delete blog posts
✓ Questions about signing up or logging in
✓ How to navigate the platform
✓ What features are available
✓ Any other questions about using Blogger

Just type your question naturally, and I'll do my best to help you out!

What would you like to know?`
    }
  },

  workflows: {
    completeJourney: {
      userQuestion: ["how to use this platform", "getting started", "complete guide", "what do i do", "tutorial", "guide"],
      response: `Welcome to Blogger! Here's your complete guide to get started:

**Step 1: Create Your Account**
- Click "Sign Up" and enter your email and password
- You'll be logged in automatically

**Step 2: Explore Existing Blogs**
- Check out the home page to see what others are writing
- Read some blogs to get inspiration

**Step 3: Write Your First Blog**
- Click "Create" in the top menu
- Write your title and content
- Hit "Publish" when ready!

**Step 4: Manage Your Content**
- Edit your blogs anytime by clicking the "Edit" button
- Delete blogs you no longer want

**Step 5: Get Help Anytime**
- Use this chat assistant (that's me!) to ask questions
- I'm always here to help!

Ready to share your story? 🚀`
    },

    troubleshooting: {
      userQuestion: ["not working", "error", "bug", "problem", "issue", "help", "broken"],
      response: `I'm sorry you're having trouble! Let me help you troubleshoot:

**Common issues and fixes:**

1. **Can't log in?**
   • Double-check your email and password
   • Make sure you've created an account first
   • Try refreshing the page

2. **Can't create a blog?**
   • Make sure you're logged in (check for user icon in top-right)
   • Both title and content fields are required

3. **Can't see the Edit/Delete buttons?**
   • These buttons only appear on YOUR own blogs
   • Make sure you're logged in with the correct account

4. **Page not loading?**
   • Try refreshing your browser
   • Check your internet connection

Still having issues? Please describe what's happening and I'll try to help! 🔧`
    }
  },

  quickAnswers: {
    "is it free": "Yes! Blogger is completely free to use. Just sign up and start blogging! 🎉",
    
    "who can see my blogs": "All published blogs are public and can be viewed by anyone on the platform. Think of it like posting on a public website!",
    
    "can i make private blogs": "Currently, all blogs are public once published. We're working on private blog features for the future! Stay tuned! 🔒",
    
    "how long can blogs be": "There's no limit! Write as much or as little as you want. Express yourself freely! 📝",
    
    "can i add images": "Right now, we support text-based blogs. Image support is coming soon! 📸",
    
    "how many blogs can i create": "Unlimited! Create as many blogs as you want. We love prolific writers! ✍️",
    
    "can i edit after publishing": "Absolutely! You can edit or delete your blogs anytime. Just click the Edit button on your post.",
    
    "do i need to verify email": "Nope! Just sign up and start writing immediately. We keep it simple. ✨",
    
    "how long does login last": "You'll stay logged in for 24 hours. After that, just log in again!",
    
    "can i change my password": "Password change feature is coming soon! For now, make sure to remember your password. 🔑",
    
    "what happens if i forget password": "Password reset is in development. Please make sure to remember your credentials for now!"
  },

  capabilities: {
    current: [
      "Create unlimited blog posts with title and content",
      "View all blogs from the community",
      "Edit and delete your own blogs",
      "Secure user authentication and login",
      "24/7 AI assistant (that's me!) to help you",
      "Clean, modern interface for easy writing",
      "Author attribution on every blog"
    ],
    
    comingSoon: [
      "Add images and media to blogs",
      "Private/draft blog posts",
      "User profiles and bio pages",
      "Like and comment on blogs",
      "Follow favorite authors",
      "Rich text formatting (bold, italic, lists)",
      "Password reset functionality",
      "Email notifications"
    ]
  },

  responses: {
    greeting: "Hello! 👋 I'm your Blogger Assistant. I'm here to help you with anything about this blogging platform. What would you like to know?",
    
    thanks: "You're very welcome! Feel free to ask me anything else. Happy blogging! ✨",
    
    goodbye: "Goodbye! Have a wonderful time blogging. Come back anytime you need help! 👋",
    
    confused: "I'm not quite sure I understood that. Could you rephrase your question? I'm here to help with anything about creating, editing, viewing blogs, or using this platform!",
    
    inappropriate: "I'm here to help you with the Blogger platform. Please ask me questions about blogging, your account, or how to use the features!",
    
    technical: "I can help you use the platform, but I don't provide technical implementation details. If you're a developer looking for API docs, please check the technical documentation. Otherwise, let me know how I can help you blog! 📚"
  }
};

module.exports = knowledgeBase;