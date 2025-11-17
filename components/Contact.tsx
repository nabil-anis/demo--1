
import React, { useState } from 'react';
import { generateContactReply } from '../services/geminiService';
// FIX: 'CopyIcon' is not exported from './Icons'.
import { /* CopyIcon, */ CheckIcon } from './Icons';

const Contact: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedReply, setGeneratedReply] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setGeneratedReply(null);

    try {
      const reply = await generateContactReply(name, email, message);
      setGeneratedReply(reply);
    } catch (err) {
      setError('Failed to generate reply. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (generatedReply) {
      navigator.clipboard.writeText(generatedReply);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section id="contact" className="py-20 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">Get In Touch</h2>
          <p className="mt-4 text-lg text-muted">Have a project in mind? Let's talk!</p>
        </div>
        <div className="max-w-2xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-light">Name</label>
              <input
                type="text"
                name="name"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="mt-1 block w-full bg-primary border border-gray-600 rounded-md shadow-sm py-3 px-4 text-light focus:outline-none focus:ring-accent focus:border-accent"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-light">Email</label>
              <input
                type="email"
                name="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="mt-1 block w-full bg-primary border border-gray-600 rounded-md shadow-sm py-3 px-4 text-light focus:outline-none focus:ring-accent focus:border-accent"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-light">Message</label>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                className="mt-1 block w-full bg-primary border border-gray-600 rounded-md shadow-sm py-3 px-4 text-light focus:outline-none focus:ring-accent focus:border-accent"
              ></textarea>
            </div>
            <div>
              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-full shadow-sm text-base font-medium text-white bg-accent hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Generating...' : 'Send & Generate AI Reply'}
              </button>
            </div>
          </form>
          {error && <p className="mt-4 text-center text-red-400">{error}</p>}
          {generatedReply && (
            <div className="mt-8 bg-primary p-6 rounded-lg relative">
              <h3 className="text-lg font-semibold text-white">AI-Generated Reply Draft:</h3>
              <p className="mt-2 text-muted whitespace-pre-wrap">{generatedReply}</p>
              <button
                onClick={handleCopy}
                className="absolute top-4 right-4 p-2 bg-gray-700 rounded-md text-light hover:bg-gray-600 transition-colors"
                aria-label="Copy to clipboard"
              >
                {/* FIX: Replaced missing CopyIcon with text. */}
                {copied ? <CheckIcon className="w-5 h-5 text-green-400" /> : <span>Copy</span>}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Contact;
