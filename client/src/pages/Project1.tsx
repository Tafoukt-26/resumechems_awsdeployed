import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import BackgroundPattern from '../components/BackgroundPattern';

const ProjectContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  font-family: 'Nunito Sans', sans-serif;
  
  @media (min-width: 768px) {
    padding: 40px 30px;
  }
`;

const ProjectHeader = styled.div`
  position: relative;
  text-align: center;
  margin-bottom: 60px;
  padding-bottom: 40px;
  border-bottom: 1px solid var(--color-border);
  overflow: hidden;
`;

const ProjectTitle = styled.h1`
  position: relative;
  z-index: 1;
  font-size: 2.5rem;
  color: var(--color-heading);
  margin-bottom: 16px;
  font-family: 'Playfair Display', serif;
`;

const ProjectSubtitle = styled.p`
  position: relative;
  z-index: 1;
  font-size: 1.2rem;
  color: var(--color-text-light);
  font-family: 'Nunito Sans', sans-serif;
  max-width: 800px;
  margin: 0 auto 20px;
  line-height: 1.6;
`;

const ButtonContainer = styled.div`
  display: flex;
  gap: 20px;
  align-items: center;
  justify-content: center;
  margin-top: 20px;
  flex-wrap: wrap;
`;

const JoinDiscordButton = styled.a`
  display: inline-block;
  background: linear-gradient(135deg, #5865F2 0%, #4752C4 100%);
  color: white;
  padding: 12px 24px;
  border-radius: 25px;
  text-decoration: none;
  font-size: 16px;
  font-weight: 600;
  font-family: 'Nunito Sans', sans-serif;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(88, 101, 242, 0.4);
  min-width: 140px;
  text-align: center;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(88, 101, 242, 0.6);
    background: linear-gradient(135deg, #4752C4 0%, #3C449C 100%);
  }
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
  color: var(--color-text);
  line-height: 1.7;
  max-width: 100%;
  
  p {
    margin-bottom: 20px;
    font-family: 'Nunito Sans', sans-serif;
  }
`;

const ProjectFeatures = styled.div`
  color: var(--color-text);
  font-family: 'Nunito Sans', sans-serif;
`;

const FeatureList = styled.ul`
  list-style-type: none;
  margin: 20px 0;
`;

const FeatureItem = styled.li`
  margin-bottom: 16px;
  position: relative;
  padding-left: 30px;
  
  &:before {
    content: '•';
    position: absolute;
    left: 0;
    color: var(--color-primary-dark);
    font-size: 1.5rem;
    line-height: 1;
  }
`;

const TechStack = styled.div`
  margin-top: 40px;
`;

const TechTitle = styled.h3`
  font-size: 1.5rem;
  color: var(--color-heading);
  margin-bottom: 20px;
  font-family: 'Playfair Display', serif;
  position: relative;
  padding-bottom: 10px;
  
  &:after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 40px;
    height: 2px;
    background-color: var(--color-primary);
  }
`;

const TechTags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;

const TechTag = styled.span`
  background-color: var(--color-accent);
  color: var(--color-primary-dark);
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 500;
  box-shadow: var(--shadow-soft);
  transition: all 0.2s;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: var(--shadow-medium);
    background-color: var(--color-primary-light);
    color: var(--color-heading);
  }
`;

const ProjectHighlight = styled.div`
  background-color: var(--color-background);
  border-radius: 12px;
  padding: 25px;
  margin-top: 40px;
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-soft);
`;

const HighlightTitle = styled.h3`
  font-size: 1.3rem;
  color: var(--color-heading);
  margin-bottom: 15px;
  font-family: 'Playfair Display', serif;
  position: relative;
`;

const DiscordServerContainer = styled.div`
  background-color: var(--color-card);
  border-radius: 12px;
  padding: 25px;
  margin-top: 40px;
  border-left: 4px solid #5865F2; /* Discord blue */
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  box-shadow: var(--shadow-medium);
  transition: transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: var(--shadow-large);
  }
  
  p {
    color: var(--color-text);
  }
`;

const DiscordImageWrapper = styled.div`
  width: 100%;
  margin: 20px 0;
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-soft);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  
  &:hover {
    transform: scale(1.02);
    box-shadow: var(--shadow-medium);
  }
`;

const DiscordImage = styled.img`
  width: 100%;
  display: block;
  object-fit: contain;
`;

const DiscordImageCaption = styled.p`
  font-size: 0.9rem;
  color: var(--color-text-light);
  font-style: italic;
  margin-top: 5px;
  text-align: center;
  width: 100%;
  font-family: 'Nunito Sans', sans-serif;
`;

const DiscordLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--color-button-text);
  font-weight: bold;
  font-size: 1.1rem;
  margin-top: 20px;
  text-decoration: none;
  padding: 12px 25px;
  background-color: var(--color-primary-dark);
  border-radius: 8px;
  transition: all 0.3s ease;
  width: auto;
  align-self: center;
  letter-spacing: 0.5px;
  
  &:hover {
    background-color: var(--color-primary);
    transform: translateY(-3px);
    box-shadow: var(--shadow-medium);
  }
  
  &:active {
    transform: translateY(-1px);
    box-shadow: var(--shadow-soft);
  }
`;

const DiscordIcon = styled.span`
  margin-right: 8px;
  font-size: 1.2rem;
`;

const ViralPostContainer = styled.div`
  background-color: var(--color-background);
  border-radius: 12px;
  padding: 25px;
  margin-top: 30px;
  border-left: 4px solid #ff4500; /* Reddit orange */
  box-shadow: var(--shadow-soft);
  border: 1px solid var(--color-border);
`;

const RedditLink = styled.a`
  display: inline-flex;
  align-items: center;
  color: #ff4500;
  font-weight: bold;
  margin-top: 15px;
  text-decoration: none;
  padding: 6px 12px;
  border-radius: 6px;
  transition: all 0.2s;
  
  &:hover {
    background-color: rgba(255, 69, 0, 0.1);
    transform: translateY(-2px);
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
  background-color: var(--color-accent);
  padding: 8px 15px;
  border-radius: 20px;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  color: var(--color-text);
  font-weight: 500;
  box-shadow: var(--shadow-soft);
  transition: transform 0.2s;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: var(--shadow-medium);
  }
`;

const CodeShowcaseContainer = styled.div`
  margin-top: 40px;
  background-color: var(--color-card);
  border-radius: 12px;
  overflow: hidden;
  box-shadow: var(--shadow-medium);
  width: 100%;
  border: 1px solid var(--color-border);
`;

const CodeTabsContainer = styled.div`
  display: flex;
  background-color: var(--color-border);
  border-bottom: 1px solid var(--color-border);
  min-height: 45px;
`;

const CodeTab = styled.button<{ $active: boolean }>`
  padding: 12px 20px;
  background-color: ${props => props.$active ? 'var(--color-background)' : 'transparent'};
  color: ${props => props.$active ? 'var(--color-text)' : 'var(--color-text-light)'};
  border: none;
  cursor: pointer;
  font-family: 'Nunito Sans', sans-serif;
  font-size: 14px;
  font-weight: ${props => props.$active ? 'bold' : 'normal'};
  transition: all 0.2s;
  border-bottom: ${props => props.$active ? '3px solid var(--color-primary)' : 'none'};
  border-top-left-radius: ${props => props.$active ? '8px' : '0'};
  border-top-right-radius: ${props => props.$active ? '8px' : '0'};
  
  &:hover {
    background-color: ${props => props.$active ? 'var(--color-background)' : 'var(--color-card)'};
    color: var(--color-text);
  }
`;

const CodeContentContainer = styled.div`
  max-height: 500px;
  overflow-y: auto;
  padding: 5px;
  background-color: var(--color-background);
  
  &::-webkit-scrollbar {
    width: 10px;
  }
  
  &::-webkit-scrollbar-track {
    background: var(--color-accent);
  }
  
  &::-webkit-scrollbar-thumb {
    background: var(--color-border);
    border-radius: 5px;
  }
  
  &::-webkit-scrollbar-thumb:hover {
    background: var(--color-primary);
  }
`;

const CodeBlock = styled.pre`
  background-color: var(--color-code-bg);
  color: var(--color-text);
  padding: 15px;
  border-radius: 4px;
  overflow-x: auto;
  font-family: 'Courier New', monospace;
  font-size: 13px;
  line-height: 1.5;
  margin: 0;
  
  .comment {
    color: #6a737d;
  }
  
  .string {
    color: #e3116c;
  }
  
  .keyword {
    color: #0550ae;
  }
  
  .function {
    color: #6f42c1;
  }
  
  .class {
    color: #22863a;
  }
  
  .number {
    color: #005cc5;
  }
  
  .decorator {
    color: #6f42c1;
  }
  
  .builtin {
    color: #e36209;
  }
`;

const DownloadButton = styled.a`
  display: inline-block;
  background-color: var(--color-primary);
  color: var(--color-button-text);
  padding: 8px 15px;
  border-radius: 6px;
  margin: 10px;
  text-decoration: none;
  font-size: 14px;
  transition: all 0.2s;
  font-family: 'Nunito Sans', sans-serif;
  font-weight: 600;
  
  &:hover {
    background-color: var(--color-primary-dark);
    transform: translateY(-2px);
    box-shadow: var(--shadow-soft);
  }
`;

const CodeHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 20px;
  background-color: var(--color-card);
  border-bottom: 1px solid var(--color-border);
  min-height: 45px;
`;

const CodeFileName = styled.span`
  color: var(--color-text);
  font-family: 'Nunito Sans', sans-serif;
  font-weight: bold;
  font-size: 14px;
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
        <BackgroundPattern />
        <ProjectTitle>Discord AI Assistant Bot</ProjectTitle>
        <ProjectSubtitle>A multi-functional Discord bot powered by OpenAI and other AI services</ProjectSubtitle>
        <ButtonContainer>
          <JoinDiscordButton href="https://discord.gg/63pdCQtnW6" target="_blank" rel="noopener noreferrer">
            🔊 Join the Discord Bot
          </JoinDiscordButton>
        </ButtonContainer>
      </ProjectHeader>
      
      <ProjectContent>
        <ProjectDescription>
          <p>
            I designed and built a comprehensive AI assistant for Discord that leverages multiple AI services to provide
            a wide range of capabilities. The bot can process different file types, extract information, and maintain
            conversational context with users.
          </p>
          <p>
            What started as a personal project quickly gained traction in academic communities, where it's now
            helping students and researchers process information across various formats including scientific papers,
            data sets, and mathematical problems.
          </p>
          
          <TechStack>
            <TechTitle>Technology Stack</TechTitle>
            <TechTags>
              <TechTag>Python</TechTag>
              <TechTag>Discord.py</TechTag>
              <TechTag>OpenAI API</TechTag>
              <TechTag>Google Cloud Vision</TechTag>
              <TechTag>Mathpix</TechTag>
              <TechTag>Wolfram Alpha</TechTag>
              <TechTag>PyPDF2</TechTag>
              <TechTag>Pandas</TechTag>
              <TechTag>Multiprocessing</TechTag>
            </TechTags>
          </TechStack>
        </ProjectDescription>
        
        <ProjectFeatures>
          <h3 className="text-xl font-bold mb-4">Key Features</h3>
          <FeatureList>
            <FeatureItem>
              <span className="font-medium">Multi-model support:</span> Uses different AI models (GPT-4o, Claude) for different channels and purposes
            </FeatureItem>
            <FeatureItem>
              <span className="font-medium">Advanced file handling:</span> Processes PDFs, images, audio files, Excel spreadsheets, and CSV data
            </FeatureItem>
            <FeatureItem>
              <span className="font-medium">OCR capabilities:</span> Extracts and processes text from images using Google Cloud Vision
            </FeatureItem>
            <FeatureItem>
              <span className="font-medium">Mathematical problem-solving:</span> Processes and solves equations using Mathpix and Wolfram Alpha
            </FeatureItem>
            <FeatureItem>
              <span className="font-medium">Conversational context management:</span> Maintains context across message threads
            </FeatureItem>
            <FeatureItem>
              <span className="font-medium">Scalable architecture:</span> Uses multiprocessing to handle multiple bot instances simultaneously
            </FeatureItem>
          </FeatureList>
        </ProjectFeatures>
      </ProjectContent>
      
      <DiscordServerContainer>
        <h3 style={{ 
          fontSize: '1.5rem', 
          fontWeight: 'bold', 
          marginBottom: '1rem', 
          color: 'var(--color-text)',
          textTransform: 'uppercase', 
          letterSpacing: '0.05em',
          fontFamily: 'Playfair Display, serif'
        }}>
          JOIN DISCORD COMMUNITY
        </h3>
        <p className="mb-4">
          Experience the Discord bot firsthand by joining our server. Connect with other users, 
          ask questions, and see all the features in action in a real-world environment.
        </p>
        
        <DiscordImageWrapper>
          <DiscordImage 
            src="/images/discord_bot_demo.png" 
            alt="Discord community preview showing bot features"
            style={{ maxWidth: '100%', height: 'auto' }}
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.onerror = null;
              // Display a fallback SVG if image fails to load
              target.src = "data:image/svg+xml;charset=UTF-8,%3Csvg width='800' height='400' xmlns='http://www.w3.org/2000/svg'%3E%3Cg%3E%3Crect x='0' y='0' width='800' height='400' fill='%232f3136'/%3E%3Ctext x='400' y='200' font-family='Arial' font-size='20' text-anchor='middle' fill='%238e9297'%3EDiscord Community Preview%3C/text%3E%3C/g%3E%3C/svg%3E";
            }}
          />
          <DiscordImageCaption>
            See the bot in action with commands like !t2i for image generation, !clear to reset context, 
            and !wa for Wolfram Alpha integration
          </DiscordImageCaption>
        </DiscordImageWrapper>
        
        <DiscordLink 
          href="https://discord.gg/63pdCQtnW6" 
          target="_blank" 
          rel="noopener noreferrer"
        >
          <DiscordIcon>🔊</DiscordIcon> Join the Discord Server
        </DiscordLink>
      </DiscordServerContainer>
      
      <ViralPostContainer>
        <h3 style={{ 
          fontSize: '1.25rem', 
          fontWeight: 'bold', 
          marginBottom: '1rem', 
          color: 'var(--color-text)',
          fontFamily: 'Playfair Display, serif'
        }}>
          Community Recognition
        </h3>
        <p className="mb-4">
          The project gained significant traction when I shared it on Reddit, where many students and educators 
          showed interest in using the bot for educational purposes.
        </p>
        
        <StatsContainer>
          <StatItem>👥 500+ Upvotes</StatItem>
          <StatItem>💬 120+ Comments</StatItem>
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
      
      <CodeShowcaseContainer>
        <div style={{ 
          margin: '15px 20px', 
          fontSize: '1.3rem',
          color: 'var(--color-text)',
          fontFamily: 'Playfair Display, serif',
          fontWeight: 'bold',
          marginBottom: '15px'
        }}>
          Source Code
        </div>
        <p style={{ margin: '0 20px 15px', color: 'var(--color-text)' }}>
          Below is the source code for my Discord bot, demonstrating how I integrated multiple APIs and 
          implemented advanced features like image processing, PDF reading, and math computation.
        </p>
        
        <CodeTabsContainer>
          <CodeTab 
            $active={activeTab === 'bot'} 
            onClick={() => setActiveTab('bot')}
          >
            bot-class.py
          </CodeTab>
          <CodeTab 
            $active={activeTab === 'main'} 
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