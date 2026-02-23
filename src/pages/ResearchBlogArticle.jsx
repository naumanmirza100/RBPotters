
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getResearchBlogPostBySlug, getRelatedResearchPosts } from '@/lib/ResearchBlogData';
import ResearchBlogArticleLayout from '@/components/research/ResearchBlogArticleLayout';
import ResearchBlogCard from '@/components/research/ResearchBlogCard';
import { 
  CalloutBox, 
  ComparisonTable, 
  ExpandableSection, 
  PullQuote 
} from '@/components/research/ArticleContentComponents';

const ResearchBlogArticle = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [relatedPosts, setRelatedPosts] = useState([]);

  useEffect(() => {
    window.scrollTo(0, 0);
    const foundPost = getResearchBlogPostBySlug(slug);
    if (foundPost) {
      setPost(foundPost);
      setRelatedPosts(getRelatedResearchPosts(foundPost.id));
    } else {
      navigate('/blog');
    }
  }, [slug, navigate]);

  if (!post) return null;

  const renderBlock = (block, index) => {
    switch (block.type) {
      case 'text':
        return (
          <p key={index} id={block.id} dangerouslySetInnerHTML={{ __html: block.content }} />
        );
      case 'header':
        const HeaderTag = `h${block.level || 2}`;
        return (
          <HeaderTag key={index} id={block.id}>
            {block.text}
          </HeaderTag>
        );
      case 'callout':
        return (
          <CalloutBox 
            key={index}
            variant={block.variant}
            title={block.title}
            content={block.content}
          />
        );
      case 'comparison_table':
        return (
          <ComparisonTable 
            key={index}
            headers={block.headers}
            rows={block.rows}
          />
        );
      case 'expandable_group':
        return (
          <div key={index} className="my-8 space-y-4 no-print-break">
            {block.items.map((item, idx) => (
              <ExpandableSection key={idx} title={item.title}>
                {item.content}
              </ExpandableSection>
            ))}
          </div>
        );
      case 'pull_quote':
        return <PullQuote key={index}>{block.content}</PullQuote>;
      default:
        return null;
    }
  };

  return (
    <>
      <ResearchBlogArticleLayout post={post} tocItems={post.toc}>
        <div className="font-medium text-xl leading-relaxed text-slate-800 mb-10 dropcap">
          {post.excerpt}
        </div>
        
        {post.blocks.map((block, index) => renderBlock(block, index))}
        
      </ResearchBlogArticleLayout>

      {/* Related Articles Footer */}
      <section className="bg-slate-50 py-16 border-t border-slate-200 no-print">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-[#1F2937] mb-8 font-heading-main">Related Research</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedPosts.slice(0, 3).map((relatedPost, idx) => (
              <div key={relatedPost.id} className="relative group">
                 <div className="absolute -top-3 -right-3 z-20 bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-lg transform rotate-6">
                    RESEARCH
                 </div>
                 <ResearchBlogCard post={relatedPost} index={idx} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default ResearchBlogArticle;
