'use client';

import React, { useState } from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    setStatus('submitting');

    try {
      const response = await fetch('https://formspree.io/f/xnpawlgd', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        setStatus('success');
        setEmail('');
      } else {
        const data = await response.json();
        setStatus('error');
        setErrorMessage(
          data.errors
            ? data.errors.map((err) => err.message).join(', ')
            : 'That did not go through. Try again in a minute.'
        );
      }
    } catch (error) {
      setStatus('error');
      setErrorMessage('That did not go through. Check your connection and try again.');
    }
  };

  return (
    <div className="w-full">
      <h3 className="font-heading text-xl font-semibold leading-tight tracking-tight text-text-content sm:text-2xl">
        One useful email a month<span className="text-primary-color">.</span>
      </h3>
      <p className="mt-2 hidden max-w-xs font-sans text-[15px] leading-relaxed text-text-content/60 sm:block">
        See what&apos;s new in the market, How we are improving, How your business is evolving.
      </p>

      <form onSubmit={handleSubmit} className="mt-5">
        <div className="flex items-end gap-4 border-b border-base-c pb-2 transition-colors focus-within:border-primary-color">
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status === 'error') setStatus('idle');
            }}
            disabled={status === 'submitting' || status === 'success'}
            placeholder="you@yourbusiness.com"
            className="min-w-0 flex-1 bg-transparent font-sans text-lg text-text-content placeholder:text-text-content/35 focus:outline-none disabled:opacity-60"
          />

          <button
            type="submit"
            disabled={status === 'submitting' || status === 'success'}
            className="shrink-0 font-heading text-2xl font-semibold text-primary-color transition-colors hover:text-text-content disabled:cursor-default disabled:opacity-60"
          >
            {status === 'submitting'
              ? 'Sending'
              : status === 'success'
                ? 'Subscribed'
                : 'Subscribe'}
          </button>
        </div>

        <div aria-live="polite" className="min-h-5 pt-2 font-sans text-[15px] leading-relaxed">
          {status === 'success' && (
            <p className="text-primary-color">You&apos;re on the list. Check your inbox.</p>
          )}
          {status === 'error' && <p className="text-red-400">{errorMessage}</p>}
        </div>
      </form>
    </div>
  );
}
