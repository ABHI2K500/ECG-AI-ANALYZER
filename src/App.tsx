import React, { useState } from 'react';
import { Upload, Heart, Activity, AlertTriangle, CheckCircle, TrendingUp, Clock, User } from 'lucide-react';

interface ECGAnalysis {
  overallRisk: 'low' | 'moderate' | 'high' | 'critical';
  heartRate: number;
  rhythm: string;
  conditions: {
    name: string;
    probability: number;
    severity: 'low' | 'moderate' | 'high' | 'critical';
    description: string;
  }[];
  recommendations: string[];
  pastEvents: {
    event: string;
    timeframe: string;
    confidence: number;
  }[];
  futureRisk: {
    condition: string;
    timeframe: string;
    probability: number;
  }[];
}

const Header: React.FC = () => (
  <header className="bg-white shadow-sm border-b border-gray-200">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center py-4">
        <div className="flex items-center space-x-3">
          <div className="bg-blue-600 p-2 rounded-lg">
            <Heart className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">CardioAI Analyzer</h1>
            <p className="text-sm text-gray-600">Advanced ECG Analysis & Risk Assessment</p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-right">
            <p className="text-sm font-medium text-gray-900">Dr. Sarah Johnson</p>
            <p className="text-xs text-gray-500">Cardiologist</p>
          </div>
          <div className="bg-gray-100 p-2 rounded-full">
            <User className="w-6 h-6 text-gray-600" />
          </div>
        </div>
      </div>
    </div>
  </header>
);

const ECGUpload: React.FC<{ onAnalyze: () => void }> = ({ onAnalyze }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      setUploadedFile(files[0].name);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      setUploadedFile(files[0].name);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-8">
      <div className="text-center mb-6">
        <Activity className="w-12 h-12 text-blue-600 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Upload ECG Report</h2>
        <p className="text-gray-600">Upload your ECG file for AI-powered cardiac analysis</p>
      </div>

      <div
        className={`border-2 border-dashed rounded-lg p-8 text-center transition-all duration-200 ${
          isDragging
            ? 'border-blue-500 bg-blue-50'
            : uploadedFile
            ? 'border-green-500 bg-green-50'
            : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50'
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {uploadedFile ? (
          <div className="space-y-4">
            <CheckCircle className="w-16 h-16 text-green-600 mx-auto" />
            <div>
              <p className="text-lg font-semibold text-green-800">File Uploaded Successfully</p>
              <p className="text-green-600">{uploadedFile}</p>
            </div>
            <button
              onClick={onAnalyze}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200 flex items-center space-x-2 mx-auto"
            >
              <Activity className="w-5 h-5" />
              <span>Analyze ECG</span>
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <Upload className="w-16 h-16 text-gray-400 mx-auto" />
            <div>
              <p className="text-lg font-semibold text-gray-700">Drop your ECG file here</p>
              <p className="text-gray-500">or click to browse</p>
            </div>
            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png,.txt,.csv"
              onChange={handleFileSelect}
              className="hidden"
              id="file-upload"
            />
            <label
              htmlFor="file-upload"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg cursor-pointer inline-block transition-colors duration-200"
            >
              Choose File
            </label>
            <p className="text-xs text-gray-400">Supports PDF, JPG, PNG, TXT, CSV files</p>
          </div>
        )}
      </div>

      <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
        <div className="flex items-start space-x-3">
          <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5" />
          <div className="text-sm">
            <p className="font-semibold text-yellow-800">Medical Disclaimer</p>
            <p className="text-yellow-700">
              This AI analysis is for demonstration purposes only and should not replace professional medical diagnosis or treatment.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const ECGVisualization: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-900">ECG Waveform Analysis</h3>
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          <span>Live Analysis</span>
        </div>
      </div>

      <div className="bg-gray-900 rounded-lg p-4 mb-4">
        <svg width="100%" height="200" className="text-green-400">
          <defs>
            <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1f2937" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
          
          {/* Simulated ECG waveform */}
          <path
            d="M0,100 L50,100 L60,80 L70,120 L80,60 L90,140 L100,100 L150,100 L160,80 L170,120 L180,60 L190,140 L200,100 L250,100 L260,80 L270,120 L280,60 L290,140 L300,100 L350,100 L360,80 L370,120 L380,60 L390,140 L400,100 L450,100 L460,80 L470,120 L480,60 L490,140 L500,100 L550,100 L560,80 L570,120 L580,60 L590,140 L600,100"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="animate-pulse"
          />
        </svg>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-blue-50 p-4 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <Heart className="w-5 h-5 text-blue-600" />
            <span className="font-semibold text-blue-900">Heart Rate</span>
          </div>
          <p className="text-2xl font-bold text-blue-600">72 BPM</p>
          <p className="text-sm text-blue-700">Normal Range</p>
        </div>

        <div className="bg-green-50 p-4 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <Activity className="w-5 h-5 text-green-600" />
            <span className="font-semibold text-green-900">Rhythm</span>
          </div>
          <p className="text-lg font-bold text-green-600">Sinus Rhythm</p>
          <p className="text-sm text-green-700">Regular</p>
        </div>

        <div className="bg-purple-50 p-4 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <TrendingUp className="w-5 h-5 text-purple-600" />
            <span className="font-semibold text-purple-900">QT Interval</span>
          </div>
          <p className="text-lg font-bold text-purple-600">420ms</p>
          <p className="text-sm text-purple-700">Normal</p>
        </div>
      </div>
    </div>
  );
};

const AnalysisResults: React.FC<{ analysis: ECGAnalysis }> = ({ analysis }) => {
  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low': return 'text-green-600 bg-green-50 border-green-200';
      case 'moderate': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'high': return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'critical': return 'text-red-600 bg-red-50 border-red-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getRiskIcon = (risk: string) => {
    switch (risk) {
      case 'low': return <CheckCircle className="w-5 h-5" />;
      case 'moderate': return <Clock className="w-5 h-5" />;
      case 'high': return <AlertTriangle className="w-5 h-5" />;
      case 'critical': return <AlertTriangle className="w-5 h-5" />;
      default: return <CheckCircle className="w-5 h-5" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Overall Risk Assessment */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Overall Risk Assessment</h3>
        <div className={`p-4 rounded-lg border-2 ${getRiskColor(analysis.overallRisk)}`}>
          <div className="flex items-center space-x-3">
            {getRiskIcon(analysis.overallRisk)}
            <div>
              <p className="font-bold text-lg capitalize">{analysis.overallRisk} Risk</p>
              <p className="text-sm opacity-80">
                Based on comprehensive ECG analysis and pattern recognition
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Detected Conditions */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Detected Conditions</h3>
        <div className="space-y-4">
          {analysis.conditions.map((condition, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold text-gray-900">{condition.name}</h4>
                <div className={`px-3 py-1 rounded-full text-sm font-medium ${getRiskColor(condition.severity)}`}>
                  {condition.probability}% confidence
                </div>
              </div>
              <p className="text-gray-600 text-sm">{condition.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Historical Analysis */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Historical Cardiac Events</h3>
        <div className="space-y-3">
          {analysis.pastEvents.map((event, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">{event.event}</p>
                <p className="text-sm text-gray-600">{event.timeframe}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-blue-600">{event.confidence}%</p>
                <p className="text-xs text-gray-500">Confidence</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Future Risk Prediction */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Future Risk Prediction</h3>
        <div className="space-y-3">
          {analysis.futureRisk.map((risk, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-red-50 border border-red-200 rounded-lg">
              <div>
                <p className="font-medium text-red-900">{risk.condition}</p>
                <p className="text-sm text-red-700">{risk.timeframe}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-red-600">{risk.probability}%</p>
                <p className="text-xs text-red-500">Risk Level</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recommendations */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Medical Recommendations</h3>
        <div className="space-y-3">
          {analysis.recommendations.map((recommendation, index) => (
            <div key={index} className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg">
              <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5" />
              <p className="text-blue-900">{recommendation}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const mockAnalysis: ECGAnalysis = {
    overallRisk: 'moderate',
    heartRate: 72,
    rhythm: 'Sinus Rhythm',
    conditions: [
      {
        name: 'Atrial Fibrillation Risk',
        probability: 23,
        severity: 'moderate',
        description: 'Slight irregularities detected in P-wave morphology suggesting increased risk for atrial fibrillation development.'
      },
      {
        name: 'Left Ventricular Hypertrophy',
        probability: 67,
        severity: 'high',
        description: 'QRS voltage criteria and ST-T changes suggest possible left ventricular hypertrophy requiring further evaluation.'
      },
      {
        name: 'Coronary Artery Disease Risk',
        probability: 34,
        severity: 'moderate',
        description: 'Subtle ST-segment changes may indicate early coronary artery disease. Stress testing recommended.'
      }
    ],
    recommendations: [
      'Schedule follow-up echocardiogram within 2 weeks',
      'Consider 24-hour Holter monitor for rhythm assessment',
      'Lifestyle modifications: reduce sodium intake, increase physical activity',
      'Monitor blood pressure regularly',
      'Consider cardiology consultation for comprehensive evaluation'
    ],
    pastEvents: [
      {
        event: 'Possible Silent MI',
        timeframe: '3-5 years ago',
        confidence: 78
      },
      {
        event: 'Hypertensive Episodes',
        timeframe: '1-2 years ago',
        confidence: 89
      }
    ],
    futureRisk: [
      {
        condition: 'Major Cardiac Event',
        timeframe: 'Next 5 years',
        probability: 28
      },
      {
        condition: 'Atrial Fibrillation',
        timeframe: 'Next 2 years',
        probability: 15
      }
    ]
  };

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      setShowResults(true);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!showResults ? (
          <div className="max-w-2xl mx-auto">
            <ECGUpload onAnalyze={handleAnalyze} />
            
            {isAnalyzing && (
              <div className="mt-8 bg-white rounded-xl shadow-lg p-8 text-center">
                <div className="animate-spin w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full mx-auto mb-4"></div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Analyzing ECG Data</h3>
                <p className="text-gray-600 mb-4">AI is processing your cardiac data...</p>
                <div className="space-y-2 text-sm text-gray-500">
                  <p>✓ Extracting waveform patterns</p>
                  <p>✓ Analyzing rhythm irregularities</p>
                  <p>✓ Detecting cardiac abnormalities</p>
                  <p>✓ Generating risk assessment</p>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <AnalysisResults analysis={mockAnalysis} />
            </div>
            <div className="space-y-6">
              <ECGVisualization />
              <button
                onClick={() => {
                  setShowResults(false);
                  setIsAnalyzing(false);
                }}
                className="w-full bg-gray-600 hover:bg-gray-700 text-white py-3 px-4 rounded-lg font-semibold transition-colors duration-200"
              >
                Analyze New ECG
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;