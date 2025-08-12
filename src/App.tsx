import React, { useState } from 'react';
import { Menu, X, Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram, CheckCircle, Users, Building, TrendingUp, Award, ArrowRight, Globe, Shield, Clock, DollarSign, FileText, Calculator, UserCheck, Calendar, AlertCircle, Download } from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showJourneyModal, setShowJourneyModal] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const openJourneyModal = () => {
    setShowJourneyModal(true);
  };

  const closeJourneyModal = () => {
    setShowJourneyModal(false);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <Building className="h-8 w-8 text-blue-800" />
              <h1 className="text-2xl font-bold text-blue-800">Potomac Golden Path</h1>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <button onClick={() => scrollToSection('home')} className="text-gray-700 hover:text-blue-800 font-medium transition-colors">
                Home
              </button>
              <button onClick={() => scrollToSection('success-stories')} className="text-gray-700 hover:text-blue-800 font-medium transition-colors">
                Success Stories
              </button>
              <button onClick={() => scrollToSection('career')} className="text-gray-700 hover:text-blue-800 font-medium transition-colors">
                Career
              </button>
              <button onClick={() => scrollToSection('facts')} className="text-gray-700 hover:text-blue-800 font-medium transition-colors">
                Facts
              </button>
            </nav>

            {/* Social Media Icons */}
            <div className="hidden md:flex items-center space-x-4">
              <a href="https://www.facebook.com/GoldenPathEB5visa/" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-blue-800 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="https://x.com/notifications" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-blue-800 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-600 hover:text-blue-800 transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="https://www.instagram.com/?hl=en" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-blue-800 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMenu}
              className="md:hidden text-gray-700 hover:text-blue-800 transition-colors"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t">
              <nav className="flex flex-col space-y-4">
                <button onClick={() => scrollToSection('home')} className="text-gray-700 hover:text-blue-800 font-medium transition-colors text-left">
                  Home
                </button>
                <button onClick={() => scrollToSection('success-stories')} className="text-gray-700 hover:text-blue-800 font-medium transition-colors text-left">
                  Success Stories
                </button>
                <button onClick={() => scrollToSection('career')} className="text-gray-700 hover:text-blue-800 font-medium transition-colors text-left">
                  Career
                </button>
                <button onClick={() => scrollToSection('facts')} className="text-gray-700 hover:text-blue-800 font-medium transition-colors text-left">
                  Facts
                </button>
              </nav>
              <div className="flex items-center space-x-4 mt-4">
                <a href="https://www.facebook.com/GoldenPathEB5visa/" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-blue-800 transition-colors">
                  <Facebook className="h-5 w-5" />
                </a>
                <a href="https://x.com/notifications" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-blue-800 transition-colors">
                  <Twitter className="h-5 w-5" />
                </a>
                <a href="#" className="text-gray-600 hover:text-blue-800 transition-colors">
                  <Linkedin className="h-5 w-5" />
                </a>
                <a href="https://www.instagram.com/?hl=en" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-blue-800 transition-colors">
                  <Instagram className="h-5 w-5" />
                </a>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative bg-gradient-to-br from-blue-900 to-blue-800 text-white">
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div 
          className="relative min-h-screen flex items-center justify-center bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.pexels.com/photos/2041627/pexels-photo-2041627.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1')"
          }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Your Gateway to the
              <span className="text-amber-400"> American Dream</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed">
              Secure your future with the EB-5 Immigrant Investor Program. Invest in America and obtain permanent residency for you and your family.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={openJourneyModal}
                className="bg-amber-500 hover:bg-amber-600 text-white font-semibold py-4 px-8 rounded-lg transition-colors duration-300 flex items-center justify-center"
              >
                Start Your Journey
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
              <button 
                onClick={() => scrollToSection('benefits')}
                className="border-2 border-white text-white hover:bg-white hover:text-blue-900 font-semibold py-4 px-8 rounded-lg transition-colors duration-300"
              >
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Start Your Journey Modal */}
      {showJourneyModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">Start Your EB-5 Journey</h2>
              <button
                onClick={closeJourneyModal}
                className="text-gray-500 hover:text-gray-700 transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <div className="p-6">
              {/* Introduction */}
              <div className="mb-8">
                <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
                  <div className="flex items-center">
                    <AlertCircle className="h-5 w-5 text-blue-500 mr-2" />
                    <p className="text-blue-700 font-medium">
                      Ready to begin your path to permanent U.S. residency? Follow our comprehensive guide below.
                    </p>
                  </div>
                </div>
              </div>

              {/* Step-by-Step Process */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Your EB-5 Journey in 6 Steps</h3>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm">1</div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 mb-2">Initial Consultation & Eligibility Assessment</h4>
                      <p className="text-gray-600 mb-2">Schedule a free consultation to assess your eligibility and discuss investment options.</p>
                      <div className="flex items-center text-sm text-blue-600">
                        <Calendar className="h-4 w-4 mr-1" />
                        <span>Duration: 1-2 weeks</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm">2</div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 mb-2">Source of Funds Documentation</h4>
                      <p className="text-gray-600 mb-2">Prepare comprehensive documentation proving the lawful source of your investment funds.</p>
                      <div className="flex items-center text-sm text-blue-600">
                        <Calendar className="h-4 w-4 mr-1" />
                        <span>Duration: 2-4 weeks</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm">3</div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 mb-2">Investment Selection & Due Diligence</h4>
                      <p className="text-gray-600 mb-2">Choose from our vetted EB-5 projects and complete thorough due diligence review.</p>
                      <div className="flex items-center text-sm text-blue-600">
                        <Calendar className="h-4 w-4 mr-1" />
                        <span>Duration: 2-3 weeks</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm">4</div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 mb-2">I-526E Petition Preparation & Filing</h4>
                      <p className="text-gray-600 mb-2">Our legal team prepares and files your I-526E petition with USCIS.</p>
                      <div className="flex items-center text-sm text-blue-600">
                        <Calendar className="h-4 w-4 mr-1" />
                        <span>Duration: 4-6 weeks</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm">5</div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 mb-2">USCIS Processing & Approval</h4>
                      <p className="text-gray-600 mb-2">Wait for USCIS to process your petition. We monitor progress and respond to any requests.</p>
                      <div className="flex items-center text-sm text-blue-600">
                        <Calendar className="h-4 w-4 mr-1" />
                        <span>Duration: 12-18 months</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm">6</div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 mb-2">Visa Processing & Green Card</h4>
                      <p className="text-gray-600 mb-2">Complete consular processing or adjust status to receive your conditional green card.</p>
                      <div className="flex items-center text-sm text-blue-600">
                        <Calendar className="h-4 w-4 mr-1" />
                        <span>Duration: 3-6 months</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Requirements Checklist */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Requirements Checklist</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                      <DollarSign className="h-5 w-5 text-green-600 mr-2" />
                      Financial Requirements
                    </h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li className="flex items-center">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                        $800,000 for TEA investment or $1,050,000 for non-TEA
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                        Proof of lawful source of funds
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                        Additional funds for legal and administrative fees
                      </li>
                    </ul>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                      <FileText className="h-5 w-5 text-blue-600 mr-2" />
                      Documentation Required
                    </h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li className="flex items-center">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                        Valid passport and birth certificate
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                        Tax returns and financial statements
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                        Business ownership documents (if applicable)
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Investment Options */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Current Investment Opportunities</h3>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="border border-gray-200 rounded-lg p-4">
                    <Building className="h-8 w-8 text-blue-600 mb-3" />
                    <h4 className="font-semibold text-gray-900 mb-2">Real Estate Development</h4>
                    <p className="text-sm text-gray-600 mb-3">Mixed-use developments in high-growth areas</p>
                    <div className="text-sm text-blue-600 font-medium">Starting at $800,000</div>
                  </div>
                  <div className="border border-gray-200 rounded-lg p-4">
                    <TrendingUp className="h-8 w-8 text-green-600 mb-3" />
                    <h4 className="font-semibold text-gray-900 mb-2">Manufacturing</h4>
                    <p className="text-sm text-gray-600 mb-3">Advanced manufacturing facilities</p>
                    <div className="text-sm text-blue-600 font-medium">Starting at $800,000</div>
                  </div>
                  <div className="border border-gray-200 rounded-lg p-4">
                    <Users className="h-8 w-8 text-purple-600 mb-3" />
                    <h4 className="font-semibold text-gray-900 mb-2">Healthcare</h4>
                    <p className="text-sm text-gray-600 mb-3">Senior living and healthcare facilities</p>
                    <div className="text-sm text-blue-600 font-medium">Starting at $800,000</div>
                  </div>
                </div>
              </div>

              {/* Cost Breakdown */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Investment Cost Breakdown</h3>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">EB-5 Investment</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">TEA Investment:</span>
                          <span className="font-medium">$800,000</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Non-TEA Investment:</span>
                          <span className="font-medium">$1,050,000</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Additional Costs</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Legal & Administrative:</span>
                          <span className="font-medium">$75,000 - $100,000</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">USCIS Filing Fees:</span>
                          <span className="font-medium">$11,160</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Next Steps */}
              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Ready to Get Started?</h3>
                <p className="text-gray-600 mb-6">
                  Take the first step towards your American dream. Our experienced team is ready to guide you through every step of the EB-5 process.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a 
                    href="tel:+16093632521"
                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-300 flex items-center justify-center"
                  >
                    <Phone className="mr-2 h-5 w-5" />
                    Call Now: (609) 363-2521
                  </a>
                  <a 
                    href="mailto:goldenpathvisaeb5@gmail.com"
                    className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-300 flex items-center justify-center"
                  >
                    <Mail className="mr-2 h-5 w-5" />
                    Email Consultation
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* What is EB-5 Section */}
      <section id="what-is-eb5" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What is the EB-5 Visa Program?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The EB-5 Immigrant Investor Program provides a path to permanent residency in the United States through investment in job-creating enterprises.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="https://images.pexels.com/photos/1595385/pexels-photo-1595385.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                alt="EB-5 Investment" 
                className="rounded-lg shadow-lg w-full h-96 object-cover"
              />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Investment Requirements</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Minimum Investment</h4>
                    <p className="text-gray-600">$800,000 in Targeted Employment Area (TEA) or $1,050,000 in non-TEA</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Job Creation</h4>
                    <p className="text-gray-600">Create or preserve at least 10 full-time jobs for qualified U.S. workers</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Active Investment</h4>
                    <p className="text-gray-600">Investment must be in an active commercial enterprise</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Complete EB-5 Investment Guide</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to know about making a successful EB-5 investment and securing your American future
            </p>
          </div>

          {/* Investment Types */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Choose Your Investment Path</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 border border-blue-200">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mr-4">
                    <Building className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-900">Direct Investment</h4>
                    <p className="text-blue-700 font-medium">Create Your Own Enterprise</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-900">Full Control</p>
                      <p className="text-gray-600 text-sm">Manage your own business and investment decisions</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-900">Higher Potential Returns</p>
                      <p className="text-gray-600 text-sm">Direct ownership of profitable business operations</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <AlertCircle className="h-5 w-5 text-amber-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-900">More Responsibility</p>
                      <p className="text-gray-600 text-sm">Requires active management and business expertise</p>
                    </div>
                  </div>
                </div>
                <div className="mt-6 p-4 bg-white rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">$1,050,000</div>
                  <div className="text-sm text-gray-600">Minimum investment for non-TEA areas</div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-8 border border-green-200">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mr-4">
                    <Users className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-900">Regional Center</h4>
                    <p className="text-green-700 font-medium">Invest Through Approved Centers</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-900">Passive Investment</p>
                      <p className="text-gray-600 text-sm">Professional management handles all operations</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-900">Lower Investment</p>
                      <p className="text-gray-600 text-sm">Reduced minimum for TEA (Targeted Employment Area)</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-900">Proven Track Record</p>
                      <p className="text-gray-600 text-sm">Established projects with job creation history</p>
                    </div>
                  </div>
                </div>
                <div className="mt-6 p-4 bg-white rounded-lg">
                  <div className="text-2xl font-bold text-green-600">$800,000</div>
                  <div className="text-sm text-gray-600">Minimum investment for TEA areas</div>
                </div>
              </div>
            </div>
          </div>

          {/* Investment Sectors */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">High-Performing Investment Sectors</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow">
                <Building className="h-10 w-10 text-blue-600 mb-4" />
                <h4 className="text-lg font-bold text-gray-900 mb-3">Real Estate Development</h4>
                <p className="text-gray-600 mb-4 text-sm">Mixed-use developments, hotels, and residential complexes in high-growth metropolitan areas.</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Avg. Job Creation:</span>
                    <span className="font-medium">15-25 per $1M</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Investment Range:</span>
                    <span className="font-medium">$800K - $1.05M</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Timeline:</span>
                    <span className="font-medium">3-5 years</span>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow">
                <TrendingUp className="h-10 w-10 text-green-600 mb-4" />
                <h4 className="text-lg font-bold text-gray-900 mb-3">Manufacturing & Industry</h4>
                <p className="text-gray-600 mb-4 text-sm">Advanced manufacturing facilities, food processing, and sustainable technology production.</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Avg. Job Creation:</span>
                    <span className="font-medium">20-30 per $1M</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Investment Range:</span>
                    <span className="font-medium">$800K - $1.05M</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Timeline:</span>
                    <span className="font-medium">2-4 years</span>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow">
                <Users className="h-10 w-10 text-purple-600 mb-4" />
                <h4 className="text-lg font-bold text-gray-900 mb-3">Healthcare & Senior Living</h4>
                <p className="text-gray-600 mb-4 text-sm">Medical facilities, assisted living communities, and specialized healthcare services.</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Avg. Job Creation:</span>
                    <span className="font-medium">25-35 per $1M</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Investment Range:</span>
                    <span className="font-medium">$800K - $1.05M</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Timeline:</span>
                    <span className="font-medium">3-6 years</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Risk Assessment */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Understanding Investment Risks & Mitigation</h3>
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-8 border border-amber-200">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                    <AlertCircle className="h-5 w-5 text-amber-600 mr-2" />
                    Potential Risks
                  </h4>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <p className="font-medium text-gray-900">Market Volatility</p>
                        <p className="text-gray-600 text-sm">Economic conditions may affect project performance</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <p className="font-medium text-gray-900">Job Creation Shortfall</p>
                        <p className="text-gray-600 text-sm">Projects may not meet required job creation targets</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <p className="font-medium text-gray-900">Capital Loss</p>
                        <p className="text-gray-600 text-sm">Investment principal may not be fully recoverable</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                    <Shield className="h-5 w-5 text-green-600 mr-2" />
                    Our Risk Mitigation
                  </h4>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <p className="font-medium text-gray-900">Thorough Due Diligence</p>
                        <p className="text-gray-600 text-sm">Comprehensive financial and legal project analysis</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <p className="font-medium text-gray-900">Experienced Partners</p>
                        <p className="text-gray-600 text-sm">Work only with proven regional centers and developers</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <p className="font-medium text-gray-900">Ongoing Monitoring</p>
                        <p className="text-gray-600 text-sm">Regular project updates and performance tracking</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Timeline & Expectations */}
          <div className="bg-gray-50 rounded-xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Investment Timeline & What to Expect</h3>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar className="h-8 w-8" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Months 1-3</h4>
                <p className="text-gray-600 text-sm">Project selection, due diligence, and investment commitment</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileText className="h-8 w-8" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Months 4-6</h4>
                <p className="text-gray-600 text-sm">I-526E petition preparation and USCIS filing</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-amber-600 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-8 w-8" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Months 7-24</h4>
                <p className="text-gray-600 text-sm">USCIS processing and petition approval</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-600 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                  <UserCheck className="h-8 w-8" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Months 25-30</h4>
                <p className="text-gray-600 text-sm">Visa processing and conditional green card receipt</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">The EB-5 Process</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A step-by-step guide to obtaining your EB-5 visa
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">1</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Choose Investment</h3>
              <p className="text-gray-600">Select a qualifying EB-5 investment project that meets all requirements</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">2</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">File I-526E</h3>
              <p className="text-gray-600">Submit your petition to USCIS with all required documentation</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">3</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Get Green Card</h3>
              <p className="text-gray-600">Receive conditional permanent residency and later remove conditions</p>
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories Section */}
      <section id="success-stories" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Success Stories</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Read about families who have successfully obtained their EB-5 visas through our program
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gray-50 rounded-lg p-6 shadow-lg">
              <img 
                src="https://images.pexels.com/photos/1128317/pexels-photo-1128317.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                alt="Success Story" 
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h3 className="text-xl font-bold text-gray-900 mb-2">The Chen Family</h3>
              <p className="text-gray-600 mb-4">
                "We invested in a hotel development project in Florida through Potomac Golden Path. The process took 22 months, but their team kept us informed throughout every step. Now our daughter attends UC Berkeley, and we've started a small tech consulting business in San Jose."
              </p>
              <div className="flex items-center text-sm text-gray-500">
                <Award className="h-4 w-4 mr-2" />
                <span>I-526E Approved March 2023</span>
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg p-6 shadow-lg">
              <img 
                src="https://images.pexels.com/photos/1497394/pexels-photo-1497394.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                alt="Success Story" 
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h3 className="text-xl font-bold text-gray-900 mb-2">The Rodriguez Family</h3>
              <p className="text-gray-600 mb-4">
                "We chose a manufacturing project in Texas that created 47 jobs through Potomac Golden Path. The hardest part was documenting our business income from Mexico, but Potomac Golden Path's experienced team helped us organize everything properly. Our baby will grow up as an American citizen."
              </p>
              <div className="flex items-center text-sm text-gray-500">
                <Award className="h-4 w-4 mr-2" />
                <span>I-526E Approved August 2023</span>
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg p-6 shadow-lg">
              <img 
                src="https://images.pexels.com/photos/2253879/pexels-photo-2253879.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                alt="Success Story" 
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h3 className="text-xl font-bold text-gray-900 mb-2">The Kim Family</h3>
              <p className="text-gray-600 mb-4">
                "We invested in a senior living facility in North Carolina with Potomac Golden Path's guidance. The due diligence process was thorough - we visited the construction site twice with Potomac Golden Path's team. After 19 months of waiting, we got approval and moved to Charlotte. My husband found work at a pharmaceutical company."
              </p>
              <div className="flex items-center text-sm text-gray-500">
                <Award className="h-4 w-4 mr-2" />
                <span>I-526E Approved January 2024</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Career Section */}
      <section id="career" className="py-20 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Career Opportunities</h2>
            <p className="text-xl max-w-3xl mx-auto">
              Explore investment opportunities and career paths available through the EB-5 program
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-6">Investment Sectors</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Building className="h-6 w-6 text-amber-400" />
                  <div>
                    <span className="text-lg font-semibold">Mixed-Use Developments</span>
                    <p className="text-blue-200 text-sm">Hotels, retail centers, and residential complexes in high-growth markets</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <TrendingUp className="h-6 w-6 text-amber-400" />
                  <div>
                    <span className="text-lg font-semibold">Advanced Manufacturing</span>
                    <p className="text-blue-200 text-sm">Food processing, automotive parts, and sustainable energy equipment</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Globe className="h-6 w-6 text-amber-400" />
                  <div>
                    <span className="text-lg font-semibold">Infrastructure & Transportation</span>
                    <p className="text-blue-200 text-sm">Airports, logistics centers, and public transportation projects</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Users className="h-6 w-6 text-amber-400" />
                  <div>
                    <span className="text-lg font-semibold">Healthcare & Senior Living</span>
                    <p className="text-blue-200 text-sm">Medical facilities, assisted living communities, and wellness centers</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Clock className="h-6 w-6 text-amber-400" />
                  <div>
                    <span className="text-lg font-semibold">Renewable Energy</span>
                    <p className="text-blue-200 text-sm">Solar farms, wind projects, and energy storage facilities</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <img 
                src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                alt="Career Opportunities" 
                className="rounded-lg shadow-lg w-full h-96 object-cover"
              />
            </div>
          </div>

          <div className="mt-16 bg-blue-800 rounded-lg p-8">
            <h3 className="text-2xl font-bold text-center mb-6">Why Choose Golden Path?</h3>
            <h3 className="text-2xl font-bold text-center mb-6">Why Choose Potomac Golden Path?</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <DollarSign className="h-12 w-12 text-amber-400 mx-auto mb-4" />
                <h4 className="text-lg font-semibold mb-2">Proven Track Record</h4>
                <p className="text-blue-200">100% success rate with I-526E approvals</p>
              </div>
              <div className="text-center">
                <Shield className="h-12 w-12 text-amber-400 mx-auto mb-4" />
                <h4 className="text-lg font-semibold mb-2">Secure Investments</h4>
                <p className="text-blue-200">Carefully vetted projects with strong job creation</p>
              </div>
              <div className="text-center">
                <Clock className="h-12 w-12 text-amber-400 mx-auto mb-4" />
                <h4 className="text-lg font-semibold mb-2">Expert Support</h4>
                <p className="text-blue-200">Dedicated team throughout your entire journey</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Facts Section */}
      <section id="facts" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">EB-5 Program Facts</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Important statistics and information about the EB-5 Immigrant Investor Program
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            <div className="text-center p-6 bg-white rounded-lg shadow-lg">
              <div className="text-4xl font-bold text-blue-600 mb-2">10,000</div>
              <div className="text-gray-600">Annual Visa Allocation</div>
            </div>
            <div className="text-center p-6 bg-white rounded-lg shadow-lg">
              <div className="text-4xl font-bold text-green-600 mb-2">$800K</div>
              <div className="text-gray-600">Minimum Investment (TEA)</div>
            </div>
            <div className="text-center p-6 bg-white rounded-lg shadow-lg">
              <div className="text-4xl font-bold text-amber-600 mb-2">10</div>
              <div className="text-gray-600">Required Jobs Created</div>
            </div>
            <div className="text-center p-6 bg-white rounded-lg shadow-lg">
              <div className="text-4xl font-bold text-purple-600 mb-2">90%</div>
              <div className="text-gray-600">Success Rate</div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Key Program Facts</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-gray-700">Established by Congress in 1990 to stimulate economic growth</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-gray-700">Created over 855,000 jobs and generated $41.8 billion in investment</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-gray-700">No English language or business experience requirements</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-gray-700">Conditional permanent residency initially, then permanent after 2 years</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <img 
                src="https://images.pexels.com/photos/1202723/pexels-photo-1202723.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                alt="EB-5 Facts" 
                className="rounded-lg shadow-lg w-full h-96 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Building className="h-8 w-8 text-amber-400" />
                <h3 className="text-xl font-bold">Potomac Golden Path</h3>
              </div>
              <p className="text-blue-200 mb-4">
                Your trusted partner in navigating the EB-5 Immigrant Investor Program for permanent U.S. residency.
              </p>
              <div className="flex space-x-4">
                <a href="https://www.facebook.com/GoldenPathEB5visa/" target="_blank" rel="noopener noreferrer" className="text-blue-200 hover:text-white transition-colors">
                  <Facebook className="h-5 w-5" />
                </a>
                <a href="https://x.com/notifications" target="_blank" rel="noopener noreferrer" className="text-blue-200 hover:text-white transition-colors">
                  <Twitter className="h-5 w-5" />
                </a>
                <a href="#" className="text-blue-200 hover:text-white transition-colors">
                  <Linkedin className="h-5 w-5" />
                </a>
                <a href="https://www.instagram.com/?hl=en" target="_blank" rel="noopener noreferrer" className="text-blue-200 hover:text-white transition-colors">
                  <Instagram className="h-5 w-5" />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><button onClick={() => scrollToSection('home')} className="text-blue-200 hover:text-white transition-colors">Home</button></li>
                <li><button onClick={() => scrollToSection('success-stories')} className="text-blue-200 hover:text-white transition-colors">Success Stories</button></li>
                <li><button onClick={() => scrollToSection('career')} className="text-blue-200 hover:text-white transition-colors">Career</button></li>
                <li><button onClick={() => scrollToSection('facts')} className="text-blue-200 hover:text-white transition-colors">Facts</button></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Our Expertise</h4>
              <ul className="space-y-2 text-blue-200">
                <li>EB-5 Eligibility Assessment</li>
                <li>Investment Project Selection</li>
                <li>I-526E Petition Preparation</li>
                <li>Source of Funds Documentation</li>
                <li>Immigration Process Management</li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-amber-400" />
                  <span className="text-blue-200">+1 (609) 363 2521</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-amber-400" />
                  <span className="text-blue-200">goldenpathvisaeb5@gmail.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="h-5 w-5 text-amber-400" />
                  <span className="text-blue-200">3490 US Rt 1, Building 16, Suite 101, Princeton NJ, 08540</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-blue-800 pt-8 mt-8 text-center text-blue-200">
            <p>&copy; 2024 Potomac Golden Path. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;