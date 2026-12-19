import { useState } from 'react';
import { CheckCircle2, Mail, PlusCircle, Send } from 'lucide-react';
import { CATEGORIES, getCategoryById } from '../data/tools';
import type { CategoryId, PricingModel, ToolSuggestion } from '../types/tool';
import contactImage from '../assets/images/contact_harmony_prism_1797613958513.jpg';

interface ContactProps {
  suggestions: ToolSuggestion[];
  onAddSuggestion: (suggestion: ToolSuggestion) => void;
}

const CONTACT_IMAGE_SRC = contactImage;

type TabMode = 'contact' | 'suggest';

const isValidEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

const isValidUrl = (url: string) => {
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
};

export function Contact({ suggestions, onAddSuggestion }: ContactProps) {
  const [imageError, setImageError] = useState(false);
  const [activeTab, setActiveTab] = useState<TabMode>('contact');

  // Contact form state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactTopic, setContactTopic] = useState('General Feedback');
  const [contactMessage, setContactMessage] = useState('');
  const [contactError, setContactError] = useState('');
  const [contactSuccess, setContactSuccess] = useState(false);

  // Suggest tool form state
  const [toolName, setToolName] = useState('');
  const [toolUrl, setToolUrl] = useState('');
  const [toolCategory, setToolCategory] = useState<CategoryId>('research-productivity');
  const [toolPricing, setToolPricing] = useState<PricingModel>('Freemium');
  const [toolDescription, setToolDescription] = useState('');
  const [suggestError, setSuggestError] = useState('');
  const [suggestSuccess, setSuggestSuccess] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactSuccess(false);

    if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim()) {
      setContactError('Please complete your name, email address, and message.');
      return;
    }
    if (!isValidEmail(contactEmail)) {
      setContactError('Please enter a valid email address.');
      return;
    }

    setContactError('');
    setContactSuccess(true);
    setContactName('');
    setContactEmail('');
    setContactMessage('');
  };

  const handleSuggestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuggestSuccess(false);

    if (!toolName.trim() || !toolUrl.trim() || !toolDescription.trim()) {
      setSuggestError('Please provide the tool name, official URL, and a brief description.');
      return;
    }
    if (!isValidUrl(toolUrl)) {
      setSuggestError('Please enter a full URL starting with https:// or http://.');
      return;
    }

    setSuggestError('');
    const newSuggestion: ToolSuggestion = {
      id: `sug-${Date.now()}`,
      toolName: toolName.trim(),
      websiteUrl: toolUrl.trim(),
      category: toolCategory,
      pricing: toolPricing,
      description: toolDescription.trim(),
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };
    onAddSuggestion(newSuggestion);
    setSuggestSuccess(true);
    setToolName('');
    setToolUrl('');
    setToolDescription('');
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Visual & Context */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-indigo-600">
                <span className="w-5 h-[2px] rounded-full bg-indigo-500" aria-hidden="true" />
                <span>Contact & Suggestions</span>
              </div>
              <h2 className="text-3xl sm:text-[2.5rem] font-extrabold tracking-[-0.03em] text-slate-950 leading-tight">
                Help keep AI Hub useful
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Have a question, feedback on the directory, or an AI tool worth sharing with
                students, developers, and creators? Reach out or submit a tool recommendation.
              </p>
            </div>

            <div className="p-2 rounded-[26px] bg-slate-50 border border-slate-200/80 shadow-[0_18px_44px_-22px_rgba(37,99,235,0.18)]">
              <div className="rounded-[18px] overflow-hidden bg-white aspect-[4/3]">
                {!imageError ? (
                  <img
                    src={CONTACT_IMAGE_SRC}
                    alt="Clear optical glass prism refracting soft blue and violet light on a crisp white surface"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-blue-50 via-white to-violet-50 flex items-center justify-center p-8 text-center">
                    <p className="font-display text-lg font-bold text-slate-800">
                      Community-Guided Directory
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="pt-2 space-y-1.5 text-sm text-slate-600 border-t border-slate-100">
              <p className="font-semibold text-slate-900 pt-2">Direct Email</p>
              <p className="text-indigo-700 font-medium">hello@aihub-directory.example</p>
              <p className="text-xs text-slate-500 pt-1 leading-relaxed">
                Submissions entered here are stored locally in your browser so you can review your
                recent recommendations immediately.
              </p>
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-slate-200/90 rounded-[24px] p-6 sm:p-9 shadow-[0_22px_60px_-24px_rgba(15,23,42,0.14)]">
              {/* Mode Switch Tabs */}
              <div className="inline-flex items-center p-1 bg-slate-100 border border-slate-200/70 rounded-xl mb-7">
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('contact');
                    setSuggestSuccess(false);
                  }}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
                    activeTab === 'contact'
                      ? 'bg-white text-slate-950 shadow-[0_1px_4px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Mail className="w-4 h-4" />
                  Send a Message
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('suggest');
                    setContactSuccess(false);
                  }}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
                    activeTab === 'suggest'
                      ? 'bg-white text-slate-950 shadow-[0_1px_4px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <PlusCircle className="w-4 h-4" />
                  Suggest a Tool
                </button>
              </div>

              {activeTab === 'contact' ? (
                <form onSubmit={handleContactSubmit} className="space-y-4.5" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-semibold text-slate-800 mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Priya Nair"
                        className="w-full px-4 py-2.5 bg-slate-50/70 focus:bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100/70 focus:outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-semibold text-slate-800 mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-4 py-2.5 bg-slate-50/70 focus:bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100/70 focus:outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-sm font-semibold text-slate-800 mb-1.5"
                    >
                      Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={contactTopic}
                      onChange={(e) => setContactTopic(e.target.value)}
                      className="w-full px-4 py-2.5 bg-slate-50/70 focus:bg-white border border-slate-200 rounded-xl text-sm text-slate-900 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100/70 focus:outline-none transition-all cursor-pointer"
                    >
                      <option>General Feedback</option>
                      <option>Report an Outdated Link</option>
                      <option>Category Suggestion</option>
                      <option>Partnership Inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-semibold text-slate-800 mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      placeholder="Share your feedback, question, or suggestion..."
                      className="w-full px-4 py-2.5 bg-slate-50/70 focus:bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100/70 focus:outline-none resize-y transition-all"
                    />
                  </div>

                  {contactError && (
                    <p className="text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-2.5">
                      {contactError}
                    </p>
                  )}

                  {contactSuccess && (
                    <div className="flex items-start gap-2.5 text-sm font-medium text-blue-900 bg-blue-50 border border-blue-200 rounded-xl px-4 py-3">
                      <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                      <span>
                        Message received. Thank you for helping improve AI Hub.
                      </span>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white btn-primary-elevated cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    Send Message
                  </button>
                </form>
              ) : (
                <div className="space-y-6">
                  <form onSubmit={handleSuggestSubmit} className="space-y-4.5" noValidate>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="tool-name"
                          className="block text-sm font-semibold text-slate-800 mb-1.5"
                        >
                          Tool Name
                        </label>
                        <input
                          id="tool-name"
                          type="text"
                          value={toolName}
                          onChange={(e) => setToolName(e.target.value)}
                          placeholder="Example AI"
                          className="w-full px-4 py-2.5 bg-slate-50/70 focus:bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100/70 focus:outline-none transition-all"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="tool-url"
                          className="block text-sm font-semibold text-slate-800 mb-1.5"
                        >
                          Official Website URL
                        </label>
                        <input
                          id="tool-url"
                          type="url"
                          value={toolUrl}
                          onChange={(e) => setToolUrl(e.target.value)}
                          placeholder="https://example.com"
                          className="w-full px-4 py-2.5 bg-slate-50/70 focus:bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100/70 focus:outline-none transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="tool-category"
                          className="block text-sm font-semibold text-slate-800 mb-1.5"
                        >
                          Category
                        </label>
                        <select
                          id="tool-category"
                          value={toolCategory}
                          onChange={(e) => setToolCategory(e.target.value as CategoryId)}
                          className="w-full px-4 py-2.5 bg-slate-50/70 focus:bg-white border border-slate-200 rounded-xl text-sm text-slate-900 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100/70 focus:outline-none transition-all cursor-pointer"
                        >
                          {CATEGORIES.map((cat) => (
                            <option key={cat.id} value={cat.id}>
                              {cat.name}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="tool-pricing"
                          className="block text-sm font-semibold text-slate-800 mb-1.5"
                        >
                          Pricing Model
                        </label>
                        <select
                          id="tool-pricing"
                          value={toolPricing}
                          onChange={(e) => setToolPricing(e.target.value as PricingModel)}
                          className="w-full px-4 py-2.5 bg-slate-50/70 focus:bg-white border border-slate-200 rounded-xl text-sm text-slate-900 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100/70 focus:outline-none transition-all cursor-pointer"
                        >
                          <option value="Free">Free</option>
                          <option value="Freemium">Freemium</option>
                          <option value="Paid">Paid</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="tool-description"
                        className="block text-sm font-semibold text-slate-800 mb-1.5"
                      >
                        Short Description
                      </label>
                      <textarea
                        id="tool-description"
                        rows={3}
                        value={toolDescription}
                        onChange={(e) => setToolDescription(e.target.value)}
                        placeholder="Describe what the tool does and who benefits most from it."
                        className="w-full px-4 py-2.5 bg-slate-50/70 focus:bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100/70 focus:outline-none resize-y transition-all"
                      />
                    </div>

                    {suggestError && (
                      <p className="text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-2.5">
                        {suggestError}
                      </p>
                    )}

                    {suggestSuccess && (
                      <div className="flex items-start gap-2.5 text-sm font-medium text-blue-900 bg-blue-50 border border-blue-200 rounded-xl px-4 py-3">
                        <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                        <span>
                          Tool suggestion saved to your browser list below. Thank you for contributing.
                        </span>
                      </div>
                    )}

                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white btn-primary-elevated cursor-pointer"
                    >
                      <PlusCircle className="w-4 h-4" />
                      Submit Tool Suggestion
                    </button>
                  </form>

                  {/* Recently submitted suggestions list */}
                  {suggestions.length > 0 && (
                    <div className="pt-5 border-t border-slate-200 space-y-3">
                      <p className="text-xs font-bold text-slate-700">
                        Your Recent Suggestions ({suggestions.length})
                      </p>
                      <ul className="space-y-2.5">
                        {suggestions.slice(0, 4).map((sug) => (
                          <li
                            key={sug.id}
                            className="p-3.5 rounded-xl bg-slate-50/80 border border-slate-200/80 flex items-start justify-between gap-3"
                          >
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-slate-900 truncate">
                                {sug.toolName}
                              </p>
                              <p className="text-xs text-slate-500 mt-0.5">
                                {getCategoryById(sug.category)?.shortName} · {sug.pricing} ·{' '}
                                {sug.submittedAt}
                              </p>
                            </div>
                            <a
                              href={sug.websiteUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 whitespace-nowrap shrink-0"
                            >
                              Visit Link
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
