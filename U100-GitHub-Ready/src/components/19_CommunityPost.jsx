import React, { useState, useRef } from 'react';
import { communityService } from '../services/communityService';
import { authService } from '../services/authService';

const CommunityPost = ({ onPostCreated, className = '' }) => {
  const [content, setContent] = useState('');
  const [attachments, setAttachments] = useState([]);
  const [isPosting, setIsPosting] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [postType, setPostType] = useState('text');
  const [linkPreview, setLinkPreview] = useState(null);
  const [projectReference, setProjectReference] = useState(null);
  const fileInputRef = useRef(null);
  const textareaRef = useRef(null);

  const maxContentLength = 2000;
  const maxAttachments = 4;

  // Common emojis for quick access
  const quickEmojis = ['👍', '❤️', '🚀', '💡', '🎯', '📈', '💰', '🔥', '⭐', '🎉'];

  const handleContentChange = (e) => {
    const newContent = e.target.value;
    if (newContent.length <= maxContentLength) {
      setContent(newContent);
      
      // Auto-resize textarea
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
        textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
      }

      // Detect and preview links
      detectLinks(newContent);
    }
  };

  const detectLinks = async (text) => {
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const urls = text.match(urlRegex);
    
    if (urls && urls.length > 0) {
      try {
        // In a real app, you'd call a service to get link preview
        const preview = await communityService.getLinkPreview(urls[0]);
        setLinkPreview(preview);
      } catch (error) {
        console.error('Failed to get link preview:', error);
        setLinkPreview(null);
      }
    } else {
      setLinkPreview(null);
    }
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    
    if (attachments.length + files.length > maxAttachments) {
      alert(`You can only attach up to ${maxAttachments} files`);
      return;
    }

    const validFiles = files.filter(file => {
      // Check file size (max 10MB)
      if (file.size > 10 * 1024 * 1024) {
        alert(`File ${file.name} is too large. Maximum size is 10MB.`);
        return false;
      }
      
      // Check file type
      const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'application/pdf', 'text/plain'];
      if (!allowedTypes.includes(file.type)) {
        alert(`File type ${file.type} is not supported.`);
        return false;
      }
      
      return true;
    });

    if (validFiles.length > 0) {
      setAttachments(prev => [...prev, ...validFiles.map(file => ({
        file,
        id: Math.random().toString(36).substr(2, 9),
        preview: file.type.startsWith('image/') ? URL.createObjectURL(file) : null
      }))]);
    }
  };

  const removeAttachment = (attachmentId) => {
    setAttachments(prev => {
      const updated = prev.filter(att => att.id !== attachmentId);
      // Clean up object URLs
      const removed = prev.find(att => att.id === attachmentId);
      if (removed && removed.preview) {
        URL.revokeObjectURL(removed.preview);
      }
      return updated;
    });
  };

  const addEmoji = (emoji) => {
    const textarea = textareaRef.current;
    if (textarea) {
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const newContent = content.substring(0, start) + emoji + content.substring(end);
      
      if (newContent.length <= maxContentLength) {
        setContent(newContent);
        
        // Restore cursor position
        setTimeout(() => {
          textarea.selectionStart = textarea.selectionEnd = start + emoji.length;
          textarea.focus();
        }, 0);
      }
    }
    setShowEmojiPicker(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!content.trim() && attachments.length === 0) {
      alert('Please add some content or attachments to your post.');
      return;
    }

    setIsPosting(true);
    
    try {
      const user = await authService.getCurrentUser();
      
      const postData = {
        content: content.trim(),
        type: postType,
        attachments: attachments.map(att => att.file),
        linkPreview,
        projectReference,
        userId: user?.id,
        timestamp: new Date().toISOString()
      };

      const newPost = await communityService.createPost(postData);
      
      // Reset form
      setContent('');
      setAttachments([]);
      setLinkPreview(null);
      setProjectReference(null);
      setPostType('text');
      
      // Notify parent component
      if (onPostCreated) {
        onPostCreated(newPost);
      }
      
    } catch (error) {
      console.error('Failed to create post:', error);
      alert('Failed to create post. Please try again.');
    } finally {
      setIsPosting(false);
    }
  };

  const remainingChars = maxContentLength - content.length;

  return (
    <div className={`bg-white rounded-lg border border-gray-200 p-6 ${className}`}>
      <form onSubmit={handleSubmit}>
        {/* Post Type Selector */}
        <div className="flex space-x-2 mb-4">
          <button
            type="button"
            onClick={() => setPostType('text')}
            className={`px-3 py-1 text-sm rounded-full transition-colors ${
              postType === 'text' 
                ? 'bg-purple-100 text-purple-700' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            💬 Text
          </button>
          <button
            type="button"
            onClick={() => setPostType('question')}
            className={`px-3 py-1 text-sm rounded-full transition-colors ${
              postType === 'question' 
                ? 'bg-purple-100 text-purple-700' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            ❓ Question
          </button>
          <button
            type="button"
            onClick={() => setPostType('insight')}
            className={`px-3 py-1 text-sm rounded-full transition-colors ${
              postType === 'insight' 
                ? 'bg-purple-100 text-purple-700' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            💡 Insight
          </button>
          <button
            type="button"
            onClick={() => setPostType('announcement')}
            className={`px-3 py-1 text-sm rounded-full transition-colors ${
              postType === 'announcement' 
                ? 'bg-purple-100 text-purple-700' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            📢 News
          </button>
        </div>

        {/* Content Input */}
        <div className="relative">
          <textarea
            ref={textareaRef}
            value={content}
            onChange={handleContentChange}
            placeholder={
              postType === 'question' ? "Ask the community a question..." :
              postType === 'insight' ? "Share your insights and experiences..." :
              postType === 'announcement' ? "Share important news or updates..." :
              "What's on your mind? Share with the community..."
            }
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none min-h-[100px]"
            style={{ maxHeight: '200px' }}
          />
          
          {/* Character Counter */}
          <div className={`absolute bottom-2 right-2 text-xs ${
            remainingChars < 50 ? 'text-red-500' : 'text-gray-400'
          }`}>
            {remainingChars}
          </div>
        </div>

        {/* Link Preview */}
        {linkPreview && (
          <div className="mt-3 border border-gray-200 rounded-lg p-3 bg-gray-50">
            <div className="flex items-start space-x-3">
              {linkPreview.image && (
                <img 
                  src={linkPreview.image} 
                  alt={linkPreview.title}
                  className="w-16 h-16 object-cover rounded"
                />
              )}
              <div className="flex-1 min-w-0">
                <div className="font-medium text-gray-900 text-sm truncate">
                  {linkPreview.title}
                </div>
                <div className="text-gray-600 text-xs mt-1 line-clamp-2">
                  {linkPreview.description}
                </div>
                <div className="text-gray-400 text-xs mt-1">
                  {linkPreview.domain}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setLinkPreview(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        )}

        {/* Attachments */}
        {attachments.length > 0 && (
          <div className="mt-3 grid grid-cols-2 md:grid-cols-4 gap-2">
            {attachments.map((attachment) => (
              <div key={attachment.id} className="relative group">
                {attachment.preview ? (
                  <img
                    src={attachment.preview}
                    alt={attachment.file.name}
                    className="w-full h-20 object-cover rounded-lg"
                  />
                ) : (
                  <div className="w-full h-20 bg-gray-100 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-2xl mb-1">📄</div>
                      <div className="text-xs text-gray-600 truncate px-1">
                        {attachment.file.name}
                      </div>
                    </div>
                  </div>
                )}
                
                <button
                  type="button"
                  onClick={() => removeAttachment(attachment.id)}
                  className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Toolbar */}
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200">
          <div className="flex items-center space-x-2">
            {/* File Upload */}
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={attachments.length >= maxAttachments}
              className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              title="Attach files"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
              </svg>
            </button>

            {/* Emoji Picker */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                title="Add emoji"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </button>

              {showEmojiPicker && (
                <div className="absolute bottom-full left-0 mb-2 bg-white border border-gray-200 rounded-lg shadow-lg p-3 z-10">
                  <div className="grid grid-cols-5 gap-1">
                    {quickEmojis.map((emoji) => (
                      <button
                        key={emoji}
                        type="button"
                        onClick={() => addEmoji(emoji)}
                        className="w-8 h-8 text-lg hover:bg-gray-100 rounded transition-colors"
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Project Reference */}
            <button
              type="button"
              onClick={() => {/* Open project selector */}}
              className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              title="Reference a project"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
              </svg>
            </button>

            {/* Poll Creator */}
            <button
              type="button"
              onClick={() => setPostType(postType === 'poll' ? 'text' : 'poll')}
              className={`p-2 rounded-lg transition-colors ${
                postType === 'poll' 
                  ? 'text-purple-600 bg-purple-100' 
                  : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
              }`}
              title="Create poll"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </button>
          </div>

          {/* Post Button */}
          <button
            type="submit"
            disabled={isPosting || (!content.trim() && attachments.length === 0)}
            className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center"
          >
            {isPosting ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Posting...
              </>
            ) : (
              'Post'
            )}
          </button>
        </div>

        {/* Poll Options (if poll type) */}
        {postType === 'poll' && (
          <div className="mt-4 p-4 bg-gray-50 rounded-lg">
            <div className="text-sm font-medium text-gray-700 mb-3">Poll Options</div>
            <div className="space-y-2">
              <input
                type="text"
                placeholder="Option 1"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
              />
              <input
                type="text"
                placeholder="Option 2"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
              />
              <button
                type="button"
                className="text-sm text-purple-600 hover:text-purple-700"
              >
                + Add Option
              </button>
            </div>
          </div>
        )}

        {/* Project Reference */}
        {projectReference && (
          <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="text-blue-500 mr-2">🏷️</div>
                <div>
                  <div className="text-sm font-medium text-blue-900">
                    Referenced Project: {projectReference.name}
                  </div>
                  <div className="text-xs text-blue-700">
                    {projectReference.industry} • {projectReference.stage}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setProjectReference(null)}
                className="text-blue-400 hover:text-blue-600"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        )}

        {/* Hidden File Input */}
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/*,.pdf,.txt"
          onChange={handleFileUpload}
          className="hidden"
        />
      </form>
    </div>
  );
};

export default CommunityPost;

