import React, { useState, useEffect, useRef } from 'react';
import MobileOptimizedButton from './24_MobileOptimizedButton';
import MobileLazyImage from './27_MobileLazyImage';
import MobilePullToRefresh from './26_MobilePullToRefresh';

const CommunityFeed = ({
  posts = [],
  onLoadMore = null,
  onRefresh = null,
  onLike = null,
  onComment = null,
  onShare = null,
  onFollow = null,
  currentUser = null,
  loading = false,
  hasMore = true,
  className = '',
  ...props
}) => {
  const [feedPosts, setFeedPosts] = useState(posts);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [expandedPosts, setExpandedPosts] = useState(new Set());
  const [commentInputs, setCommentInputs] = useState({});
  const feedRef = useRef(null);

  // Update posts when prop changes
  useEffect(() => {
    setFeedPosts(posts);
  }, [posts]);

  // Handle refresh
  const handleRefresh = async () => {
    if (isRefreshing || !onRefresh) return;
    
    setIsRefreshing(true);
    try {
      const newPosts = await onRefresh();
      if (newPosts) {
        setFeedPosts(newPosts);
      }
    } catch (error) {
      console.error('Failed to refresh feed:', error);
    } finally {
      setIsRefreshing(false);
    }
  };

  // Handle load more
  const handleLoadMore = async () => {
    if (isLoadingMore || !hasMore || !onLoadMore) return;
    
    setIsLoadingMore(true);
    try {
      const newPosts = await onLoadMore();
      if (newPosts && newPosts.length > 0) {
        setFeedPosts(prev => [...prev, ...newPosts]);
      }
    } catch (error) {
      console.error('Failed to load more posts:', error);
    } finally {
      setIsLoadingMore(false);
    }
  };

  // Handle scroll for infinite loading
  useEffect(() => {
    const handleScroll = () => {
      if (!feedRef.current) return;
      
      const { scrollTop, scrollHeight, clientHeight } = feedRef.current;
      const scrollPercentage = (scrollTop + clientHeight) / scrollHeight;
      
      if (scrollPercentage > 0.8 && hasMore && !isLoadingMore) {
        handleLoadMore();
      }
    };

    const feedElement = feedRef.current;
    if (feedElement) {
      feedElement.addEventListener('scroll', handleScroll);
      return () => feedElement.removeEventListener('scroll', handleScroll);
    }
  }, [hasMore, isLoadingMore]);

  // Toggle post expansion
  const togglePostExpansion = (postId) => {
    setExpandedPosts(prev => {
      const newSet = new Set(prev);
      if (newSet.has(postId)) {
        newSet.delete(postId);
      } else {
        newSet.add(postId);
      }
      return newSet;
    });
  };

  // Handle comment input
  const handleCommentChange = (postId, value) => {
    setCommentInputs(prev => ({
      ...prev,
      [postId]: value
    }));
  };

  // Submit comment
  const handleCommentSubmit = async (postId) => {
    const comment = commentInputs[postId]?.trim();
    if (!comment || !onComment) return;
    
    try {
      await onComment(postId, comment);
      setCommentInputs(prev => ({
        ...prev,
        [postId]: ''
      }));
      
      // Update post comments count
      setFeedPosts(prev => prev.map(post => 
        post.id === postId 
          ? { ...post, commentsCount: (post.commentsCount || 0) + 1 }
          : post
      ));
    } catch (error) {
      console.error('Failed to submit comment:', error);
    }
  };

  // Handle like
  const handleLike = async (postId) => {
    if (!onLike) return;
    
    // Optimistic update
    setFeedPosts(prev => prev.map(post => {
      if (post.id === postId) {
        const isLiked = post.isLiked;
        return {
          ...post,
          isLiked: !isLiked,
          likesCount: isLiked ? post.likesCount - 1 : post.likesCount + 1
        };
      }
      return post;
    }));
    
    try {
      await onLike(postId);
    } catch (error) {
      // Revert optimistic update
      setFeedPosts(prev => prev.map(post => {
        if (post.id === postId) {
          const isLiked = post.isLiked;
          return {
            ...post,
            isLiked: !isLiked,
            likesCount: isLiked ? post.likesCount - 1 : post.likesCount + 1
          };
        }
        return post;
      }));
      console.error('Failed to like post:', error);
    }
  };

  // Handle share
  const handleShare = async (post) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${post.author.name}'s post`,
          text: post.content,
          url: window.location.href
        });
      } catch (error) {
        // Fallback to copy to clipboard
        if (navigator.clipboard) {
          navigator.clipboard.writeText(window.location.href);
        }
      }
    }
    
    if (onShare) {
      onShare(post);
    }
  };

  // Format time ago
  const formatTimeAgo = (date) => {
    const now = new Date();
    const postDate = new Date(date);
    const diffInSeconds = Math.floor((now - postDate) / 1000);
    
    if (diffInSeconds < 60) return 'Just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}d ago`;
    
    return postDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  // Render post content
  const renderPostContent = (post) => {
    const isExpanded = expandedPosts.has(post.id);
    const shouldTruncate = post.content.length > 200;
    const displayContent = shouldTruncate && !isExpanded 
      ? post.content.substring(0, 200) + '...'
      : post.content;

    return (
      <div className="mb-3">
        <p className="text-gray-900 leading-relaxed whitespace-pre-wrap">
          {displayContent}
        </p>
        
        {shouldTruncate && (
          <button
            onClick={() => togglePostExpansion(post.id)}
            className="text-purple-600 text-sm font-medium mt-1 hover:underline"
          >
            {isExpanded ? 'Show less' : 'Read more'}
          </button>
        )}
      </div>
    );
  };

  // Render post media
  const renderPostMedia = (post) => {
    if (!post.media || post.media.length === 0) return null;

    return (
      <div className="mb-3">
        {post.media.length === 1 ? (
          <MobileLazyImage
            src={post.media[0].url}
            alt="Post media"
            className="w-full rounded-lg object-cover max-h-96"
          />
        ) : (
          <div className="grid grid-cols-2 gap-2">
            {post.media.slice(0, 4).map((media, index) => (
              <div key={index} className="relative">
                <MobileLazyImage
                  src={media.url}
                  alt={`Post media ${index + 1}`}
                  className="w-full h-32 rounded-lg object-cover"
                />
                {index === 3 && post.media.length > 4 && (
                  <div className="absolute inset-0 bg-black bg-opacity-50 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-lg">
                      +{post.media.length - 4}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  // Render post actions
  const renderPostActions = (post) => (
    <div className="flex items-center justify-between pt-3 border-t border-gray-100">
      <div className="flex items-center space-x-6">
        <button
          onClick={() => handleLike(post.id)}
          className={`flex items-center space-x-1 transition-colors ${
            post.isLiked ? 'text-red-500' : 'text-gray-500 hover:text-red-500'
          }`}
        >
          <span className="text-lg">{post.isLiked ? '❤️' : '🤍'}</span>
          <span className="text-sm font-medium">{post.likesCount || 0}</span>
        </button>
        
        <button
          onClick={() => {
            const input = document.getElementById(`comment-input-${post.id}`);
            if (input) input.focus();
          }}
          className="flex items-center space-x-1 text-gray-500 hover:text-purple-500 transition-colors"
        >
          <span className="text-lg">💬</span>
          <span className="text-sm font-medium">{post.commentsCount || 0}</span>
        </button>
        
        <button
          onClick={() => handleShare(post)}
          className="flex items-center space-x-1 text-gray-500 hover:text-blue-500 transition-colors"
        >
          <span className="text-lg">📤</span>
          <span className="text-sm font-medium">Share</span>
        </button>
      </div>
      
      <button className="text-gray-400 hover:text-gray-600 transition-colors">
        <span className="text-lg">⋯</span>
      </button>
    </div>
  );

  // Render comment input
  const renderCommentInput = (post) => (
    <div className="mt-3 pt-3 border-t border-gray-100">
      <div className="flex items-center space-x-3">
        <MobileLazyImage
          src={currentUser?.avatar}
          alt={currentUser?.name}
          className="w-8 h-8 rounded-full object-cover flex-shrink-0"
          fallback={
            <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
              <span className="text-purple-600 text-xs font-bold">
                {currentUser?.name?.charAt(0) || 'U'}
              </span>
            </div>
          }
        />
        
        <div className="flex-1 flex items-center space-x-2">
          <input
            id={`comment-input-${post.id}`}
            type="text"
            placeholder="Write a comment..."
            value={commentInputs[post.id] || ''}
            onChange={(e) => handleCommentChange(post.id, e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleCommentSubmit(post.id);
              }
            }}
            className="flex-1 px-3 py-2 border border-gray-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
          
          {commentInputs[post.id]?.trim() && (
            <MobileOptimizedButton
              variant="primary"
              size="small"
              onClick={() => handleCommentSubmit(post.id)}
              className="px-4 py-2 rounded-full"
            >
              Post
            </MobileOptimizedButton>
          )}
        </div>
      </div>
    </div>
  );

  // Render single post
  const renderPost = (post) => (
    <div key={post.id} className="bg-white border-b border-gray-100 p-4">
      {/* Post Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-3">
          <MobileLazyImage
            src={post.author.avatar}
            alt={post.author.name}
            className="w-10 h-10 rounded-full object-cover"
            fallback={
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                <span className="text-purple-600 font-bold">
                  {post.author.name?.charAt(0) || '?'}
                </span>
              </div>
            }
          />
          
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="font-semibold text-gray-900">{post.author.name}</h3>
              {post.author.verified && (
                <span className="text-blue-500 text-sm">✓</span>
              )}
              {post.author.role && (
                <span className="px-2 py-0.5 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">
                  {post.author.role}
                </span>
              )}
            </div>
            <p className="text-sm text-gray-500">
              {post.author.title} • {formatTimeAgo(post.createdAt)}
            </p>
          </div>
        </div>
        
        {onFollow && post.author.id !== currentUser?.id && (
          <MobileOptimizedButton
            variant={post.author.isFollowing ? "outline" : "primary"}
            size="small"
            onClick={() => onFollow(post.author.id)}
          >
            {post.author.isFollowing ? 'Following' : 'Follow'}
          </MobileOptimizedButton>
        )}
      </div>

      {/* Post Content */}
      {renderPostContent(post)}

      {/* Post Media */}
      {renderPostMedia(post)}

      {/* Post Tags */}
      {post.tags && post.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-3">
          {post.tags.map((tag, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium hover:bg-gray-200 cursor-pointer"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/* Post Actions */}
      {renderPostActions(post)}

      {/* Comment Input */}
      {currentUser && renderCommentInput(post)}

      {/* Recent Comments Preview */}
      {post.recentComments && post.recentComments.length > 0 && (
        <div className="mt-3 space-y-2">
          {post.recentComments.slice(0, 2).map((comment, index) => (
            <div key={index} className="flex items-start space-x-2">
              <MobileLazyImage
                src={comment.author.avatar}
                alt={comment.author.name}
                className="w-6 h-6 rounded-full object-cover flex-shrink-0"
                fallback={
                  <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center">
                    <span className="text-gray-600 text-xs">
                      {comment.author.name?.charAt(0) || '?'}
                    </span>
                  </div>
                }
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm">
                  <span className="font-medium text-gray-900">{comment.author.name}</span>
                  <span className="text-gray-700 ml-1">{comment.content}</span>
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  {formatTimeAgo(comment.createdAt)}
                </p>
              </div>
            </div>
          ))}
          
          {post.commentsCount > 2 && (
            <button className="text-sm text-purple-600 font-medium hover:underline">
              View all {post.commentsCount} comments
            </button>
          )}
        </div>
      )}
    </div>
  );

  // Empty state
  if (!loading && feedPosts.length === 0) {
    return (
      <div className={`bg-white ${className}`} {...props}>
        <div className="flex flex-col items-center justify-center py-12 text-gray-500">
          <div className="text-6xl mb-4">📱</div>
          <div className="text-lg font-medium mb-2">No posts yet</div>
          <div className="text-sm text-center">
            Be the first to share something with the community!
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-gray-50 ${className}`} {...props}>
      <MobilePullToRefresh
        onRefresh={handleRefresh}
        refreshing={isRefreshing}
      >
        <div
          ref={feedRef}
          className="h-full overflow-y-auto"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {/* Posts */}
          <div className="divide-y divide-gray-100">
            {feedPosts.map(renderPost)}
          </div>

          {/* Loading More */}
          {isLoadingMore && (
            <div className="flex items-center justify-center py-8">
              <div className="flex items-center space-x-2">
                <svg className="animate-spin h-5 w-5 text-purple-600" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <span className="text-gray-600">Loading more posts...</span>
              </div>
            </div>
          )}

          {/* End of Feed */}
          {!hasMore && feedPosts.length > 0 && (
            <div className="text-center py-8 text-gray-500">
              <div className="text-sm">You've reached the end of the feed</div>
            </div>
          )}

          {/* Initial Loading */}
          {loading && feedPosts.length === 0 && (
            <div className="space-y-4 p-4">
              {[...Array(3)].map((_, index) => (
                <div key={index} className="bg-white rounded-lg p-4 animate-pulse">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                    <div className="flex-1">
                      <div className="h-4 bg-gray-200 rounded w-1/3 mb-1"></div>
                      <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-4 bg-gray-200 rounded"></div>
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </MobilePullToRefresh>
    </div>
  );
};

// Story/Status component
export const CommunityStories = ({
  stories = [],
  currentUser = null,
  onViewStory = null,
  onAddStory = null,
  className = '',
  ...props
}) => {
  return (
    <div className={`bg-white border-b border-gray-100 p-4 ${className}`} {...props}>
      <div className="flex space-x-3 overflow-x-auto scrollbar-hide">
        {/* Add Story */}
        {currentUser && onAddStory && (
          <button
            onClick={onAddStory}
            className="flex-shrink-0 flex flex-col items-center space-y-1"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center border-2 border-white shadow-sm">
              <span className="text-white text-2xl">+</span>
            </div>
            <span className="text-xs text-gray-600 font-medium">Your Story</span>
          </button>
        )}

        {/* Stories */}
        {stories.map((story, index) => (
          <button
            key={story.id || index}
            onClick={() => onViewStory && onViewStory(story)}
            className="flex-shrink-0 flex flex-col items-center space-y-1"
          >
            <div className={`w-16 h-16 rounded-full p-0.5 ${
              story.viewed ? 'bg-gray-300' : 'bg-gradient-to-br from-purple-400 to-pink-400'
            }`}>
              <MobileLazyImage
                src={story.author.avatar}
                alt={story.author.name}
                className="w-full h-full rounded-full object-cover border-2 border-white"
                fallback={
                  <div className="w-full h-full bg-purple-100 rounded-full border-2 border-white flex items-center justify-center">
                    <span className="text-purple-600 font-bold">
                      {story.author.name?.charAt(0) || '?'}
                    </span>
                  </div>
                }
              />
            </div>
            <span className="text-xs text-gray-600 font-medium truncate w-16 text-center">
              {story.author.name}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

// Trending topics component
export const CommunityTrending = ({
  topics = [],
  onTopicClick = null,
  className = '',
  ...props
}) => {
  return (
    <div className={`bg-white border-b border-gray-100 p-4 ${className}`} {...props}>
      <h3 className="font-semibold text-gray-900 mb-3">Trending Topics</h3>
      <div className="flex flex-wrap gap-2">
        {topics.map((topic, index) => (
          <button
            key={index}
            onClick={() => onTopicClick && onTopicClick(topic)}
            className="px-3 py-1.5 bg-purple-50 text-purple-700 rounded-full text-sm font-medium hover:bg-purple-100 transition-colors"
          >
            #{topic.name}
            {topic.count && (
              <span className="ml-1 text-purple-500">({topic.count})</span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CommunityFeed;

