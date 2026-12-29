import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

const PROGRAM_OPTIONS = [
  'Business Etiquette',
  'Social Etiquette',
  'Dining Etiquette',
  'Customized Workshops',
];

export function InquiryScreen({ initialProgram = '', onSubmitSuccess }) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [preferredProgram, setPreferredProgram] = useState(initialProgram);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) {
      setError('Please enter your full name and email address.');
      return;
    }
    setError('');
    setSubmitted(true);
    onSubmitSuccess?.({
      fullName,
      email,
      organization,
      preferredProgram,
      message,
    });
  };

  if (submitted) {
    return (
      <div className="page-body" style={{ textAlign: 'center', paddingTop: 44 }}>
        <CheckCircle2
          size={48}
          color="#1b6e42"
          style={{ margin: '0 auto 14px' }}
        />
        <h1 className="serif-title">Request Received</h1>
        <p className="page-subtitle" style={{ maxWidth: 280, margin: '0 auto 22px' }}>
          Thank you, {fullName}. Ms. Tee&apos;s team will follow up at{' '}
          <strong>{email}</strong> shortly.
        </p>
        <button
          type="button"
          className="btn btn-navy"
          onClick={() => {
            setSubmitted(false);
            setFullName('');
            setEmail('');
            setOrganization('');
            setMessage('');
          }}
        >
          Send Another Request
        </button>
      </div>
    );
  }

  return (
    <div className="page-body">
      <h1 className="serif-title">Request Information</h1>
      <p className="page-subtitle">Let us know how we can help you.</p>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label className="form-label" htmlFor="req-name">
            Full Name <span>*</span>
          </label>
          <input
            id="req-name"
            type="text"
            className="form-control"
            placeholder="Enter your name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="req-email">
            Email Address <span>*</span>
          </label>
          <input
            id="req-email"
            type="email"
            className="form-control"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="req-org">
            Organization
          </label>
          <input
            id="req-org"
            type="text"
            className="form-control"
            placeholder="Enter your organization"
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="req-program">
            Preferred Program
          </label>
          <select
            id="req-program"
            className="form-control"
            value={preferredProgram}
            onChange={(e) => setPreferredProgram(e.target.value)}
          >
            <option value="">Select a program</option>
            {PROGRAM_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="req-msg">
            Message (Optional)
          </label>
          <textarea
            id="req-msg"
            rows={3}
            className="form-control"
            placeholder="Tell us more about your interest..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            style={{ resize: 'vertical' }}
          />
        </div>

        {error && (
          <p
            style={{
              color: '#b43c3c',
              fontSize: 12,
              margin: '0 0 10px',
              fontWeight: 500,
            }}
          >
            {error}
          </p>
        )}

        <button type="submit" className="btn btn-navy" style={{ marginTop: 4 }}>
          Submit Request
        </button>
      </form>
    </div>
  );
}
