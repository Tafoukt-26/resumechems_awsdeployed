import React, { useState, useEffect } from 'react';
import styled from 'styled-components';

const ProjectContainer = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  padding: 40px 20px;
`;

const ProjectHeader = styled.div`
  text-align: center;
  margin-bottom: 50px;
`;

const ProjectTitle = styled.h1`
  font-size: 2.5rem;
  color: #50fa7b;
  margin-bottom: 10px;
`;

const ProjectSubtitle = styled.p`
  font-size: 1.2rem;
  color: #bd93f9;
`;

const ProjectContent = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 30px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ProjectDescription = styled.div`
  color: #f8f8f2;
  line-height: 1.6;
  max-width: 100%;
  
  p {
    margin-bottom: 20px;
  }
`;

const ProjectFeatures = styled.div`
  color: #f8f8f2;
`;

const FeatureList = styled.ul`
  list-style-type: none;
`;

const FeatureItem = styled.li`
  margin-bottom: 15px;
  position: relative;
  padding-left: 30px;
  
  &:before {
    content: '⭐';
    position: absolute;
    left: 0;
    color: #ff79c6;
  }
`;

const TechStack = styled.div`
  margin-top: 40px;
`;

const TechTitle = styled.h3`
  font-size: 1.5rem;
  color: #ff79c6;
  margin-bottom: 20px;
`;

const TechTags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;

const TechTag = styled.span`
  background-color: #44475a;
  color: #f8f8f2;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 0.9rem;
`;

const ProjectHighlight = styled.div`
  background-color: #282a36;
  border-radius: 8px;
  padding: 20px;
  margin-top: 40px;
`;

const HighlightTitle = styled.h3`
  font-size: 1.3rem;
  color: #ff79c6;
  margin-bottom: 15px;
`;

const DiscordServerContainer = styled.div`
  background-color: #36393f; /* Discord's dark theme color */
  border-radius: 8px;
  padding: 20px;
  margin-top: 40px;
  border-left: 4px solid #5865F2; /* Discord blue */
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`;

const DiscordImageWrapper = styled.div`
  width: 100%;
  margin: 15px 0;
  border-radius: 6px;
  overflow: hidden;
  border: 2px solid #2f3136;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
`;

const DiscordImage = styled.img`
  width: 100%;
  display: block;
  object-fit: contain;
`;

const DiscordImageCaption = styled.p`
  font-size: 0.9rem;
  color: #a1a1a1;
  font-style: italic;
  margin-top: 5px;
  text-align: center;
  width: 100%;
`;

const DiscordLink = styled.a`
  display: inline-flex;
  align-items: center;
  color: #5865F2;
  font-weight: bold;
  margin-top: 15px;
  text-decoration: none;
  padding: 10px 20px;
  background-color: #2f3136;
  border-radius: 4px;
  transition: all 0.2s;
  
  &:hover {
    background-color: #5865F2;
    color: white;
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(88, 101, 242, 0.4);
  }
`;

const DiscordIcon = styled.span`
  margin-right: 8px;
  font-size: 1.2rem;
`;

const ViralPostContainer = styled.div`
  background-color: #1e1e2e;
  border-radius: 8px;
  padding: 20px;
  margin-top: 30px;
  border-left: 4px solid #ff4500; /* Reddit orange */
`;

const RedditLink = styled.a`
  display: inline-flex;
  align-items: center;
  color: #ff4500;
  font-weight: bold;
  margin-top: 15px;
  text-decoration: none;
  
  &:hover {
    text-decoration: underline;
  }
`;

const RedditIcon = styled.span`
  margin-right: 8px;
  font-size: 1.2rem;
`;

const StatsContainer = styled.div`
  display: flex;
  gap: 20px;
  margin-top: 15px;
  flex-wrap: wrap;
`;

const StatItem = styled.div`
  background-color: #44475a;
  padding: 8px 15px;
  border-radius: 20px;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
`;

const CodeShowcaseContainer = styled.div`
  margin-top: 40px;
  background-color: #282a36;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
  width: 100%;
`;

const CodeTabsContainer = styled.div`
  display: flex;
  background-color: #21222c;
`;

const CodeTab = styled.button<{ active: boolean }>`
  padding: 12px 20px;
  background-color: ${props => props.active ? '#282a36' : 'transparent'};
  color: ${props => props.active ? '#50fa7b' : '#f8f8f2'};
  border: none;
  cursor: pointer;
  font-family: 'Courier New', monospace;
  font-size: 14px;
  font-weight: ${props => props.active ? 'bold' : 'normal'};
  transition: all 0.2s;
  
  &:hover {
    background-color: ${props => props.active ? '#282a36' : '#313342'};
  }
`;

const CodeContentContainer = styled.div`
  max-height: 500px;
  overflow-y: auto;
  padding: 5px;
  
  &::-webkit-scrollbar {
    width: 10px;
  }
  
  &::-webkit-scrollbar-track {
    background: #21222c;
  }
  
  &::-webkit-scrollbar-thumb {
    background: #44475a;
    border-radius: 5px;
  }
  
  &::-webkit-scrollbar-thumb:hover {
    background: #6272a4;
  }
`;

const CodeBlock = styled.pre`
  background-color: #282a36;
  color: #f8f8f2;
  padding: 15px;
  border-radius: 4px;
  overflow-x: auto;
  font-family: 'Courier New', monospace;
  font-size: 13px;
  line-height: 1.5;
  margin: 0;
  
  .comment {
    color: #6272a4;
  }
  
  .string {
    color: #f1fa8c;
  }
  
  .keyword {
    color: #ff79c6;
  }
  
  .function {
    color: #50fa7b;
  }
  
  .class {
    color: #8be9fd;
  }
  
  .number {
    color: #bd93f9;
  }
  
  .decorator {
    color: #f1fa8c;
  }
  
  .builtin {
    color: #8be9fd;
  }
`;

const DownloadButton = styled.a`
  display: inline-block;
  background-color: #50fa7b;
  color: #282a36;
  padding: 8px 15px;
  border-radius: 4px;
  margin: 10px;
  text-decoration: none;
  font-size: 14px;
  transition: all 0.2s;
  
  &:hover {
    background-color: #8be9fd;
    transform: translateY(-2px);
  }
`;

const CodeHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 15px;
  background-color: #21222c;
  border-bottom: 1px solid #44475a;
`;

const CodeFileName = styled.span`
  color: #8be9fd;
  font-family: 'Courier New', monospace;
  font-weight: bold;
`;

// Helper function to highlight Python syntax
const highlightPython = (code: string) => {
  if (!code) return '';
  
  // Replace HTML characters to prevent XSS
  const escapeHtml = (text: string) => {
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  };
  
  const escapedCode = escapeHtml(code);
  
  // Python keywords
  const keywords = [
    'and', 'as', 'assert', 'async', 'await', 'break', 'class', 'continue', 
    'def', 'del', 'elif', 'else', 'except', 'False', 'finally', 'for', 
    'from', 'global', 'if', 'import', 'in', 'is', 'lambda', 'None', 
    'nonlocal', 'not', 'or', 'pass', 'raise', 'return', 'True', 'try', 
    'while', 'with', 'yield'
  ];
  
  // Python builtins
  const builtins = [
    'abs', 'all', 'any', 'ascii', 'bin', 'bool', 'bytearray', 'bytes', 
    'callable', 'chr', 'classmethod', 'compile', 'complex', 'delattr', 
    'dict', 'dir', 'divmod', 'enumerate', 'eval', 'exec', 'filter', 'float', 
    'format', 'frozenset', 'getattr', 'globals', 'hasattr', 'hash', 'help', 
    'hex', 'id', 'input', 'int', 'isinstance', 'issubclass', 'iter', 'len', 
    'list', 'locals', 'map', 'max', 'memoryview', 'min', 'next', 'object', 
    'oct', 'open', 'ord', 'pow', 'print', 'property', 'range', 'repr', 
    'reversed', 'round', 'set', 'setattr', 'slice', 'sorted', 'staticmethod', 
    'str', 'sum', 'super', 'tuple', 'type', 'vars', 'zip', '__import__'
  ];
  
  // Create a regex for different code elements
  const patterns = [
    // Triple quoted strings
    { regex: /("""[\s\S]*?"""|'''[\s\S]*?''')/g, className: 'string' },
    // Comments
    { regex: /(#.*)/g, className: 'comment' },
    // Single and double quoted strings
    { regex: /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')/g, className: 'string' },
    // Numbers
    { regex: /\b(\d+\.?\d*|\.\d+)\b/g, className: 'number' },
    // Decorators
    { regex: /(@[\w.]+)/g, className: 'decorator' },
    // Keywords
    { regex: new RegExp(`\\b(${keywords.join('|')})\\b`, 'g'), className: 'keyword' },
    // Builtins
    { regex: new RegExp(`\\b(${builtins.join('|')})\\b`, 'g'), className: 'builtin' },
    // Function definitions
    { regex: /\b(def\s+)(\w+)(?=\s*\()/g, replacement: '<span class="keyword">$1</span><span class="function">$2</span>' },
    // Class definitions
    { regex: /\b(class\s+)(\w+)(?=\s*[:\(])/g, replacement: '<span class="keyword">$1</span><span class="class">$2</span>' }
  ];
  
  // Apply syntax highlighting
  let highlightedCode = escapedCode;
  
  patterns.forEach(pattern => {
    if (pattern.replacement) {
      highlightedCode = highlightedCode.replace(pattern.regex, pattern.replacement);
    } else {
      highlightedCode = highlightedCode.replace(pattern.regex, (match) => {
        return `<span class="${pattern.className}">${match}</span>`;
      });
    }
  });
  
  // Replace newlines with <br> to preserve formatting
  highlightedCode = highlightedCode.replace(/\n/g, '<br>');
  
  return highlightedCode;
};

const Project1 = () => {
  // State to track which code file is currently being displayed
  const [activeTab, setActiveTab] = useState<'bot' | 'main'>('bot');
  const [highlightedBotCode, setHighlightedBotCode] = useState('');
  const [highlightedMainCode, setHighlightedMainCode] = useState('');

  // Code content
  const botClassCode = `"""
Discord AI Assistant Bot

This module implements a Discord bot that integrates with OpenAI's models, Google Cloud Vision,
Mathpix, and Wolfram Alpha to provide a comprehensive AI assistant experience. The bot can process
various file types (including PDFs, images, audio, CSV, Excel) and maintain conversational context.

Author: [Your Name]
Date: March 2025
Version: 2.0
"""

import os
import re
import json
import csv
from io import BytesIO
import logging

# Third-party imports
import discord
import openai
import aiohttp
import requests
import pandas as pd
import pytesseract
import wolframalpha
from PIL import Image
from PyPDF2 import PdfReader
from google.oauth2 import service_account
from google.cloud import vision


class Bot:
    """
    A Discord bot that integrates with various AI services to provide comprehensive
    assistance with multiple types of files and queries.
    
    The bot can:
    - Process text, code, CSV, Excel, PDFs
    - Extract text from images using Google Cloud Vision or Mathpix
    - Transcribe audio files
    - Process mathematical queries with Wolfram Alpha
    - Maintain conversation context with OpenAI's chat models
    """

    def __init__(self, model_id, token, api_key, allowed_channel_ids):
        """
        Initialize the Bot with necessary credentials and settings.
        
        Args:
            model_id (str): The OpenAI model ID to use (e.g., 'gpt-4o')
            token (str): Discord bot token
            api_key (str): OpenAI API key
            allowed_channel_ids (list): List of Discord channel IDs where the bot is allowed to operate
        """
        self.model_id = model_id
        self.token = token
        self.api_key = api_key
        self.allowed_channel_ids = allowed_channel_ids
        openai.api_key = self.api_key
        
        # Dictionary to store conversations by channel: {channel_id: conversation_history}
        self.user_conversations = {}
        
        # Configure logging
        logging.basicConfig(
            level=logging.INFO,
            format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
        )
        self.logger = logging.getLogger(__name__)

    # ... and more code (abbreviated for readability)`;

  const mainScriptCode = `"""
Discord AI Assistant Bot - Main Script

This is the entry point for the Discord AI Assistant bot application.
It manages multiple bot instances across different Discord channels using multiprocessing.

The script initializes and runs multiple instances of the Bot class, each configured with:
- Different AI models (GPT-4o, Claude, etc.)
- Different Discord tokens
- Different allowed channels

Author: [Your Name]
Date: March 2025
Version: 2.0
"""

import os
import logging
from multiprocessing import Process
from Bot import Bot


# Set up logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
    handlers=[
        logging.FileHandler("discord_bot.log"),
        logging.StreamHandler()
    ]
)
logger = logging.getLogger(__name__)


def bot_factory(model_id, token, api_key, channel_ids):
    """
    Create a bot instance function that can be run in a separate process.
    
    Args:
        model_id (str): The AI model to use (e.g., 'gpt-4o', 'o1-preview')
        token (str): Discord bot token
        api_key (str): OpenAI API key
        channel_ids (list): List of Discord channel IDs where the bot is allowed to operate
        
    Returns:
        function: A function that, when called, creates and runs a bot instance
    """
    def bot_instance():
        try:
            logger.info(f"Starting bot with model {model_id} in channels {channel_ids}")
            bot = Bot(model_id, token, api_key, channel_ids)
            bot.run_discord_bot()
        except Exception as e:
            logger.error(f"Error in bot instance with model {model_id}: {str(e)}")
            
    return bot_instance


def main():
    """
    Main function to set up and run multiple bot instances.
    Each instance runs in its own process and is assigned specific Discord channels.
    """
    # ... and more code (abbreviated for readability)`;

  // Apply syntax highlighting when component mounts or code changes
  useEffect(() => {
    setHighlightedBotCode(highlightPython(botClassCode));
    setHighlightedMainCode(highlightPython(mainScriptCode));
  }, [botClassCode, mainScriptCode]);

  return (
    <ProjectContainer>
      <ProjectHeader>
        <ProjectTitle>Discord Bot Using LLM API</ProjectTitle>
        <ProjectSubtitle>Winter 2023</ProjectSubtitle>
      </ProjectHeader>
      
      <ProjectContent>
        <ProjectDescription>
          <p>
            I developed a sophisticated Discord bot that leverages the power of OpenAI's GPT-3.5 and GPT-4 APIs 
            to provide intelligent responses and assistance to users within Discord communities.
          </p>
          <p>
            The bot includes fine-tuning and deployment of language models, capable of processing various
            file formats including images, PDFs, audio files, Excel spreadsheets, and all UTF-8 encoded files.
          </p>
          <p>
            The project gained significant traction with over 2 million views and received thousands of
            requests from students wanting to utilize the bot for educational purposes, particularly for
            homework assistance and study help.
          </p>
          
          <TechStack>
            <TechTitle>Technologies Used</TechTitle>
            <TechTags>
              <TechTag>Python</TechTag>
              <TechTag>Discord API</TechTag>
              <TechTag>OpenAI API</TechTag>
              <TechTag>GPT-3.5/GPT-4</TechTag>
              <TechTag>WolframAlpha API</TechTag>
              <TechTag>Mathpix API</TechTag>
              <TechTag>Google OCR API</TechTag>
            </TechTags>
          </TechStack>
        </ProjectDescription>
        
        <ProjectFeatures>
          <h3 className="text-xl font-bold mb-4">Key Features</h3>
          <FeatureList>
            <FeatureItem>
              <span className="font-medium">!t2i Command:</span> Image generation capabilities through text-to-image conversion.
            </FeatureItem>
            <FeatureItem>
              <span className="font-medium">!wa Command:</span> Integration with WolframAlpha API for enhanced mathematical reasoning.
            </FeatureItem>
            <FeatureItem>
              <span className="font-medium">!mp Command:</span> Integration with Mathpix API for improved recognition of chemical structures and mathematical equations through OCR.
            </FeatureItem>
            <FeatureItem>
              <span className="font-medium">!clear Command:</span> Clears conversation context to start fresh interactions with the bot.
            </FeatureItem>
            <FeatureItem>
              <span className="font-medium">Multi-format Support:</span> Processing capability for images, PDFs, audio files, Excel, and UTF-8 files.
            </FeatureItem>
            <FeatureItem>
              <span className="font-medium">Multi-instance Architecture:</span> Runs multiple bot instances with different AI models across channels.
            </FeatureItem>
          </FeatureList>
        </ProjectFeatures>
      </ProjectContent>
      
      <ViralPostContainer>
        <h3 className="text-xl font-bold mb-4">Viral Reddit Post</h3>
        <p className="mb-4">
          My Discord bot gained massive popularity when I shared it on Reddit. The post went viral, showcasing 
          the bot's capabilities and generating thousands of requests from students eager to use it for their studies.
        </p>
        
        <StatsContainer>
          <StatItem>👥 2M+ Views</StatItem>
          <StatItem>💬 Thousands of Comments</StatItem>
          <StatItem>🚀 Viral Community Response</StatItem>
        </StatsContainer>
        <RedditLink 
          href="https://www.reddit.com/r/ChatGPT/comments/12g3umk/free_gpt_discord_bot_for_students/" 
          target="_blank" 
          rel="noopener noreferrer"
        >
          <RedditIcon>🔗</RedditIcon> View the Original Reddit Post
        </RedditLink>
      </ViralPostContainer>
      
      <ProjectHighlight style={{ marginTop: '40px' }}>
        <h3 className="text-xl font-bold mb-4 text-[#ff79c6]">Project Impact</h3>
        <p className="text-gray-300 mb-4">
          The Discord bot gained remarkable popularity with 2 million views and was featured on Reddit, 
          where it received thousands of requests from students eager to use it for academic assistance. 
          This project demonstrated my ability to integrate multiple APIs and create practical AI-powered 
          tools that solve real problems for users.
        </p>
      </ProjectHighlight>
      
      <DiscordServerContainer>
        <h3 className="text-2xl font-bold mb-4 text-[#ff79c6]">Join Our Community</h3>
        <p className="text-gray-300 mb-4">
          Experience the Discord bot firsthand by joining our server. Connect with other users, ask questions, 
          and see all the features in action in a real-world environment with our AI-powered assistance.
        </p>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          <DiscordImageWrapper>
            <DiscordImage 
              src="https://i.imgur.com/QJpNnX0.png" 
              alt="Discord bot command interface with welcome message" 
            />
            <DiscordImageCaption>
              Bot setup in our community server, showing available commands and file format support
            </DiscordImageCaption>
          </DiscordImageWrapper>
          
          <DiscordImageWrapper>
            <DiscordImage 
              src="https://i.imgur.com/s5HZXCB.png" 
              alt="Discord bot analyzing chemical equation" 
            />
            <DiscordImageCaption>
              The bot analyzing a chemical equation using Mathpix OCR and providing a detailed explanation
            </DiscordImageCaption>
          </DiscordImageWrapper>
        </div>
        
        <div className="mt-6 p-4 bg-[#2f3136] rounded-md">
          <h4 className="text-lg font-semibold mb-2 text-[#50fa7b]">Available Commands:</h4>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
            <li className="flex items-center"><span className="text-[#ff79c6] font-mono mr-2">!t2i</span> Generate images from text descriptions</li>
            <li className="flex items-center"><span className="text-[#ff79c6] font-mono mr-2">!wa</span> Solve complex math problems with WolframAlpha</li>
            <li className="flex items-center"><span className="text-[#ff79c6] font-mono mr-2">!mp</span> Process and analyze chemical equations and math formulas</li>
            <li className="flex items-center"><span className="text-[#ff79c6] font-mono mr-2">!clear</span> Reset the conversation context</li>
          </ul>
        </div>
        
        <DiscordLink 
          href="https://discord.gg/REAL-AI" 
          target="_blank" 
          rel="noopener noreferrer"
          style={{ margin: '20px auto', display: 'flex', justifyContent: 'center', width: 'fit-content' }}
        >
          <DiscordIcon>🔗</DiscordIcon> Join the Discord Server
        </DiscordLink>
      </DiscordServerContainer>
      
      <CodeShowcaseContainer>
        <HighlightTitle style={{ margin: '15px 20px' }}>Source Code</HighlightTitle>
        <p style={{ margin: '0 20px 15px', color: '#f8f8f2' }}>
          Below is the source code for my Discord bot, demonstrating how I integrated multiple APIs and 
          implemented advanced features like image processing, PDF reading, and math computation.
        </p>
        
        <CodeTabsContainer>
          <CodeTab 
            active={activeTab === 'bot'} 
            onClick={() => setActiveTab('bot')}
          >
            bot-class.py
          </CodeTab>
          <CodeTab 
            active={activeTab === 'main'} 
            onClick={() => setActiveTab('main')}
          >
            main-script.py
          </CodeTab>
        </CodeTabsContainer>
        
        <CodeHeader>
          <CodeFileName>{activeTab === 'bot' ? 'bot-class.py' : 'main-script.py'}</CodeFileName>
          <DownloadButton href="#" download={activeTab === 'bot' ? 'bot-class.py' : 'main-script.py'}>
            Download
          </DownloadButton>
        </CodeHeader>
        
        <CodeContentContainer>
          <CodeBlock 
            dangerouslySetInnerHTML={{ 
              __html: activeTab === 'bot' ? highlightedBotCode : highlightedMainCode 
            }} 
          />
        </CodeContentContainer>
      </CodeShowcaseContainer>
    </ProjectContainer>
  );
};

export default Project1;