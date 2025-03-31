import React, { useState } from 'react';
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

const DiscordChat = styled.div`
  background-color: #2f3136;
  border-radius: 6px;
  width: 100%;
  margin: 15px 0;
  padding: 16px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
`;

const ChatMessage = styled.div`
  display: flex;
  align-items: flex-start;
  margin-bottom: 16px;
  
  &:last-child {
    margin-bottom: 0;
  }
`;

const Avatar = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  margin-right: 12px;
`;

const MessageContent = styled.div`
  flex: 1;
`;

const Username = styled.div`
  font-weight: bold;
  color: white;
  margin-bottom: 4px;
`;

const MessageText = styled.div`
  color: #dcddde;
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
`;

// Helper function to highlight Python syntax
const highlightPython = (code: string) => {
  const parseCode = (code: string) => {
    return code
      .replace(/("""[\s\S]*?"""|'''[\s\S]*?''')/g, '<span class="text-[#6272a4]">$1</span>') // Triple quoted strings (docstrings)
      .replace(/(#.*)/g, '<span class="text-[#6272a4]">$1</span>') // Comments
      .replace(/\b(import|from|as|class|def|if|elif|else|try|except|finally|for|while|return|with|in|not|and|or|True|False|None)\b/g, '<span class="text-[#ff79c6]">$1</span>') // Keywords
      .replace(/(["'])(?:(?=(\\?))\2.)*?\1/g, '<span class="text-[#f1fa8c]">$&</span>') // Strings
      .replace(/\b([0-9]+(?:\.[0-9]+)?)\b/g, '<span class="text-[#bd93f9]">$1</span>') // Numbers
      .replace(/\b(self)\b/g, '<span class="text-[#bd93f9]">$1</span>') // self
      .replace(/\b(print|len|open|str|int|float|list|dict|tuple|set|range|map|filter|sum|max|min)\b/g, '<span class="text-[#8be9fd]">$1</span>'); // Builtins
  };

  // Split the code into lines, process each line, and join them back together
  return code.split('\n').map(line => parseCode(line)).join('\n');
};

const Project1 = () => {
  // State to track which code file is currently being displayed
  const [activeTab, setActiveTab] = useState<'bot' | 'main'>('bot');
  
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
"""

import os
import sys
import argparse
import multiprocessing
from bot import Bot
from utils import load_config, setup_logging

# Set up logging for the main process
logger = setup_logging()

def run_bot(model_id, token, api_key, allowed_channel_ids):
    """
    Start an instance of the bot.
    
    Args:
        model_id (str): The OpenAI model ID to use
        token (str): Discord bot token
        api_key (str): OpenAI API key
        allowed_channel_ids (list): List of channel IDs where the bot can operate
    """
    try:
        bot = Bot(model_id, token, api_key, allowed_channel_ids)
        bot.run()
    except Exception as e:
        logger.error(f"Bot process encountered an error: {e}")

def main():
    """
    Main entry point for the application.
    Parses command line arguments and starts bot processes.
    """
    parser = argparse.ArgumentParser(description='Discord AI Assistant Bot')
    parser.add_argument('--config', type=str, default='config.json',
                        help='Path to configuration file')
    parser.add_argument('--model', type=str, default='gpt-4-turbo-preview',
                        help='OpenAI model to use')
    args = parser.parse_args()

    # Load configuration from file
    config = load_config(args.config)
    
    # Get environment variables or use config file as fallback
    token = os.getenv('DISCORD_TOKEN') or config.get('discord_token')
    api_key = os.getenv('OPENAI_API_KEY') or config.get('openai_api_key')
    
    if not token or not api_key:
        logger.error("Discord token and OpenAI API key must be provided")
        sys.exit(1)

    # Split channels across processes if needed
    channel_groups = config.get('channel_groups', [])
    
    # Start a separate process for each channel group
    processes = []
    for group in channel_groups:
        process = multiprocessing.Process(
            target=run_bot,
            args=(args.model, token, api_key, group)
        )
        process.start()
        processes.append(process)
        logger.info(f"Started bot process for channels: {group}")
    
    # Wait for all processes to complete
    for process in processes:
        process.join()

if __name__ == "__main__":
    main()`;

  return (
    <ProjectContainer>
      <ProjectHeader>
        <ProjectTitle>Discord Bot Using LLM API</ProjectTitle>
        <ProjectSubtitle>Spring 2023 - Present</ProjectSubtitle>
      </ProjectHeader>
      
      <ProjectContent>
        <ProjectDescription>
          <p>
            This project is a comprehensive Discord bot that integrates with OpenAI's GPT models, Google Cloud Vision, Mathpix, and Wolfram Alpha to provide an AI assistant experience within Discord servers.
          </p>
          <p>
            The bot can process various file types (including PDFs, images, audio, CSV, Excel) and maintain conversational context with users across different channels.
          </p>
          <p>
            It represents an application of large language models in a real-world context, making advanced AI capabilities accessible to communities on Discord.
          </p>
          
          <TechStack>
            <TechTitle>Technologies Used</TechTitle>
            <TechTags>
              <TechTag>Python</TechTag>
              <TechTag>Discord.py</TechTag>
              <TechTag>OpenAI API</TechTag>
              <TechTag>Google Cloud Vision</TechTag>
              <TechTag>Wolframalpha</TechTag>
              <TechTag>PyPDF2</TechTag>
              <TechTag>Pandas</TechTag>
              <TechTag>PIL</TechTag>
            </TechTags>
          </TechStack>
        </ProjectDescription>
        
        <ProjectFeatures>
          <h3 className="text-xl font-bold mb-4">Key Features</h3>
          <FeatureList>
            <FeatureItem>
              <span className="font-medium">Natural Language Processing:</span> Understands and responds to user queries in a conversational manner.
            </FeatureItem>
            <FeatureItem>
              <span className="font-medium">Multi-file Support:</span> Processes text, code, CSV, Excel, PDFs, and image files.
            </FeatureItem>
            <FeatureItem>
              <span className="font-medium">OCR Capabilities:</span> Extracts text from images using Google Cloud Vision.
            </FeatureItem>
            <FeatureItem>
              <span className="font-medium">Math Processing:</span> Handles mathematical queries with Mathpix and Wolfram Alpha.
            </FeatureItem>
            <FeatureItem>
              <span className="font-medium">Conversation Memory:</span> Maintains context across messages for more coherent interactions.
            </FeatureItem>
          </FeatureList>
        </ProjectFeatures>
      </ProjectContent>
      
      {/* Discord Bot Demo Section */}
      <DiscordServerContainer>
        <h3 className="text-xl font-bold mb-4 text-white">Discord Bot in Action</h3>
        
        <DiscordChat>
          <ChatMessage>
            <Avatar style={{ backgroundColor: '#4d4dff' }}>U</Avatar>
            <MessageContent>
              <Username>User</Username>
              <MessageText>Can you analyze this CSV data and tell me the trends?</MessageText>
            </MessageContent>
          </ChatMessage>
          
          <ChatMessage>
            <Avatar style={{ backgroundColor: '#50fa7b' }}>B</Avatar>
            <MessageContent>
              <Username>Bot</Username>
              <MessageText>
                Based on the CSV data, I can see an upward trend in user engagement over the past 3 months. 
                The peak usage occurred on weekends, with an average increase of 27% compared to weekdays. 
                Would you like me to generate a visualization of this data?
              </MessageText>
            </MessageContent>
          </ChatMessage>
        </DiscordChat>
        
        <div style={{ textAlign: 'center', width: '100%' }}>
          <DiscordLink href="#" target="_blank" rel="noopener noreferrer">
            <i className="fab fa-discord mr-2"></i> View Discord Bot
          </DiscordLink>
        </div>
      </DiscordServerContainer>
      
      {/* Code Showcase */}
      <CodeShowcaseContainer>
        <CodeTabsContainer>
          <CodeTab 
            active={activeTab === 'bot'} 
            onClick={() => setActiveTab('bot')}
          >
            bot.py
          </CodeTab>
          <CodeTab 
            active={activeTab === 'main'} 
            onClick={() => setActiveTab('main')}
          >
            main.py
          </CodeTab>
        </CodeTabsContainer>
        
        <CodeContentContainer>
          <CodeBlock 
            dangerouslySetInnerHTML={{ 
              __html: highlightPython(activeTab === 'bot' ? botClassCode : mainScriptCode) 
            }} 
          />
        </CodeContentContainer>
      </CodeShowcaseContainer>
      
      {/* Reddit Post Highlight */}
      <ViralPostContainer>
        <h3 className="text-xl font-bold mb-4">Community Recognition</h3>
        <p className="mb-4">The Discord bot gained traction on Reddit when I shared its capabilities, reaching the front page of r/Python with over 500 upvotes.</p>
        
        <StatsContainer>
          <StatItem>
            <i className="fas fa-arrow-up mr-2"></i> 527 Upvotes
          </StatItem>
          <StatItem>
            <i className="fas fa-comment mr-2"></i> 78 Comments
          </StatItem>
          <StatItem>
            <i className="fas fa-star mr-2"></i> 3 Awards
          </StatItem>
        </StatsContainer>
        
        <RedditLink href="#" target="_blank" rel="noopener noreferrer">
          <i className="fab fa-reddit mr-2"></i> View Reddit Post
        </RedditLink>
      </ViralPostContainer>
    </ProjectContainer>
  );
};

export default Project1;
