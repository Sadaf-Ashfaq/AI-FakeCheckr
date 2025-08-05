// Scan.jsx
import React, { useState } from 'react';
import { Shield, Search, Image, Link, Newspaper, ArrowRight, Upload, Globe, FileText } from 'lucide-react';
import './Scan.css';
import { useNavigate } from 'react-router-dom';


const Scan = () => {
  const navigate = useNavigate();
  const [showOptions, setShowOptions] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [scanData, setScanData] = useState({
    image: null,
    link: '',
    news: ''
  });

  const handleStartScanning = () => {
    setShowOptions(true);
  };

  const handleOptionSelect = (option) => {
    setSelectedOption(option);
    setShowOptions(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setScanData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setScanData(prev => ({
        ...prev,
        image: file
      }));
    }
  };

  const handleScanSubmit = (e) => {
    e.preventDefault();
    // Handle scan logic here
    console.log('Scan attempt:', { type: selectedOption, data: scanData });
  };

  const handleBackToOptions = () => {
    setSelectedOption(null);
    setShowOptions(true);
    setScanData({
      image: null,
      link: '',
      news: ''
    });
  };

  const scanOptions = [
    {
      id: 'image',
      title: 'Scan Image',
      description: 'Upload an image to check for misinformation or deep fakes',
      icon: Image,
      color: '#10b981'
    },
    {
      id: 'link',
      title: 'Scan Link',
      description: 'Verify the credibility of a website or article link',
      icon: Link,
      color: '#3b82f6'
    },
    {
      id: 'news',
      title: 'Scan News',
      description: 'Fact-check news articles and verify their authenticity',
      icon: Newspaper,
      color: '#f59e0b'
    }
  ];

  return (
    <div className="scan-container">
      <div className="scan-wrapper">
        <div className="scan-content">
          {/* Header Section */}
          <div className="scan-header">
            <div className="scan-logo">
              <Shield className="scan-logo-icon" />
              <span className="scan-logo-text">FakeCheckr</span>
            </div>
            <h1 className="scan-title">Fact-Check Content</h1>
            <p className="scan-subtitle">
              Use our advanced AI to verify images, links, and news articles for authenticity
            </p>
          </div>

          {/* Main Content */}
          <div className="scan-main">
            {!showOptions && !selectedOption && (
              <div className="scan-start">
                <div className="scan-graphic">
                  <Search className="scan-graphic-icon" />
                </div>
                <h2 className="scan-start-title">Ready to Fact-Check?</h2>
                <p className="scan-start-description">
                  Click the button below to start scanning and verify the authenticity of your content
                </p>
                <button 
                  className="start-scan-btn"
                  onClick={handleStartScanning}
                >
                  <Search className="button-icon" />
                  START SCANNING
                </button>
              </div>
            )}

            {showOptions && (
              <div className="scan-options">
                <h2 className="options-title">Choose Scan Type</h2>
                <p className="options-subtitle">Select what you'd like to fact-check</p>
                <div className="options-grid">
                  {scanOptions.map((option) => {
                    const IconComponent = option.icon;
                    return (
                      <div
                        key={option.id}
                        className="option-card"
                        onClick={() => handleOptionSelect(option.id)}
                      >
                        <div className="option-icon" style={{ backgroundColor: option.color }}>
                          <IconComponent className="option-icon-svg" />
                        </div>
                        <h3 className="option-title">{option.title}</h3>
                        <p className="option-description">{option.description}</p>
                        <div className="option-arrow">
                          <ArrowRight className="arrow-icon" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {selectedOption && (
              <div className="scan-form-container">
                <div className="scan-form-header">
                  <button 
                    className="back-btn"
                    onClick={handleBackToOptions}
                  >
                    ← Back to Options
                  </button>
                  <h2 className="form-title">
                    {scanOptions.find(opt => opt.id === selectedOption)?.title}
                  </h2>
                </div>

                <form className="scan-form" onSubmit={handleScanSubmit}>
                  {selectedOption === 'image' && (
                    <div className="form-group">
                      <label className="form-label">
                        <Upload className="label-icon" />
                        Upload Image
                      </label>
                      <div className="file-upload-container">
                        <input
                          type="file"
                          id="image-upload"
                          accept="image/*"
                          onChange={handleFileUpload}
                          className="file-input"
                        />
                        <label htmlFor="image-upload" className="file-upload-label">
                          <Upload className="upload-icon" />
                          <span>
                            {scanData.image ? scanData.image.name : 'Click to upload or drag and drop'}
                          </span>
                        </label>
                      </div>
                    </div>
                  )}

                  {selectedOption === 'link' && (
                    <div className="form-group">
                      <label htmlFor="link" className="form-label">
                        <Globe className="label-icon" />
                        Website or Article Link
                      </label>
                      <div className="input-container">
                        <Link className="input-icon" />
                        <input
                          type="url"
                          id="link"
                          name="link"
                          value={scanData.link}
                          onChange={handleInputChange}
                          className="form-input"
                          placeholder="https://example.com/article"
                          required
                        />
                      </div>
                    </div>
                  )}

                  {selectedOption === 'news' && (
                    <div className="form-group">
                      <label htmlFor="news" className="form-label">
                        <FileText className="label-icon" />
                        News Article Text
                      </label>
                      <div className="textarea-container">
                        <textarea
                          id="news"
                          name="news"
                          value={scanData.news}
                          onChange={handleInputChange}
                          className="form-textarea"
                          placeholder="Paste the news article text here..."
                          rows="8"
                          required
                        />
                      </div>
                    </div>
                  )}

                  <button type="submit" className="submit-scan-btn">
                    <Search className="button-icon" />
                    Analyze Content
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>

        {/* Side Visual */}
        <div className="scan-visual">
          <div className="visual-content">
            <div className="visual-graphic">
              <Shield className="visual-icon" />
            </div>
            <h2 className="visual-title">AI-Powered Verification</h2>
            <p className="visual-description">
              Our advanced algorithms analyze content across multiple databases to 
              provide accurate fact-checking results in seconds.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Scan;