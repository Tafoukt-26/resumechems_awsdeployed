import React from 'react';
import styled from 'styled-components';
import { useDeviceDetection, getMobileOS, getBrowser, isTouchDevice } from '../hooks/useDeviceDetection';

const DeviceCard = styled.div<{ $deviceType: 'mobile' | 'tablet' | 'desktop' }>`
  padding: 20px;
  border-radius: 12px;
  border: 2px solid;
  background: ${props => {
    switch (props.$deviceType) {
      case 'mobile':
        return 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
      case 'tablet':
        return 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)';
      case 'desktop':
        return 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)';
      default:
        return 'linear-gradient(135deg, #d299c2 0%, #fef9d7 100%)';
    }
  }};
  border-color: ${props => {
    switch (props.$deviceType) {
      case 'mobile':
        return '#667eea';
      case 'tablet':
        return '#fcb69f';
      case 'desktop':
        return '#a8edea';
      default:
        return '#d299c2';
    }
  }};
  color: ${props => props.$deviceType === 'mobile' ? 'white' : '#333'};
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);
  }

  @media (max-width: 768px) {
    padding: 15px;
    font-size: 14px;
  }
`;

const DeviceIcon = styled.div<{ $deviceType: 'mobile' | 'tablet' | 'desktop' }>`
  font-size: 2rem;
  margin-bottom: 15px;
  text-align: center;
  
  &:before {
    content: '${props => {
      switch (props.$deviceType) {
        case 'mobile':
          return '📱';
        case 'tablet':
          return '📱';
        case 'desktop':
          return '💻';
        default:
          return '🖥️';
      }
    }}';
  }
`;

const DeviceTitle = styled.h3`
  margin: 0 0 15px 0;
  text-align: center;
  text-transform: capitalize;
  font-size: 1.5rem;
`;

const DeviceInfo = styled.div`
  display: grid;
  gap: 8px;
  
  p {
    margin: 0;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 4px 0;
    border-bottom: 1px solid rgba(0, 0, 0, 0.1);
    
    &:last-child {
      border-bottom: none;
    }
  }

  strong {
    font-weight: 600;
  }
`;

const TouchIndicator = styled.span<{ $hasTouch: boolean }>`
  display: inline-block;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: bold;
  background: ${props => props.$hasTouch ? '#4ade80' : '#f87171'};
  color: white;
`;

interface DeviceAwareComponentProps {
  showDetailedInfo?: boolean;
}

const DeviceAwareComponent: React.FC<DeviceAwareComponentProps> = ({ showDetailedInfo = true }) => {
  const deviceInfo = useDeviceDetection();
  const mobileOS = getMobileOS();
  const browser = getBrowser();
  const hasTouch = isTouchDevice();

  return (
    <DeviceCard $deviceType={deviceInfo.deviceType}>
      <DeviceIcon $deviceType={deviceInfo.deviceType} />
      <DeviceTitle>{deviceInfo.deviceType} Device</DeviceTitle>
      
      <DeviceInfo>
        <p>
          <strong>Screen Size:</strong>
          <span>{deviceInfo.screenWidth} × {deviceInfo.screenHeight}px</span>
        </p>
        
        <p>
          <strong>Touch Support:</strong>
          <TouchIndicator $hasTouch={hasTouch}>
            {hasTouch ? 'Touch' : 'No Touch'}
          </TouchIndicator>
        </p>
        
        {showDetailedInfo && (
          <>
            <p>
              <strong>Browser:</strong>
              <span>{browser}</span>
            </p>
            
            {mobileOS && (
              <p>
                <strong>Mobile OS:</strong>
                <span>{mobileOS}</span>
              </p>
            )}
            
            <p>
              <strong>Orientation:</strong>
              <span>{deviceInfo.screenWidth > deviceInfo.screenHeight ? 'Landscape' : 'Portrait'}</span>
            </p>
          </>
        )}
      </DeviceInfo>
      
      {/* Conditional content based on device type */}
      {deviceInfo.isMobile && (
        <p style={{ marginTop: '15px', padding: '10px', background: 'rgba(255,255,255,0.2)', borderRadius: '8px' }}>
          📱 <strong>Mobile Experience:</strong> Optimized for touch interactions and smaller screens
        </p>
      )}
      
      {deviceInfo.isTablet && (
        <p style={{ marginTop: '15px', padding: '10px', background: 'rgba(0,0,0,0.1)', borderRadius: '8px' }}>
          📲 <strong>Tablet Experience:</strong> Enhanced layout with touch-friendly controls
        </p>
      )}
      
      {deviceInfo.isDesktop && (
        <p style={{ marginTop: '15px', padding: '10px', background: 'rgba(0,0,0,0.1)', borderRadius: '8px' }}>
          🖥️ <strong>Desktop Experience:</strong> Full-featured interface with hover effects
        </p>
      )}
    </DeviceCard>
  );
};

export default DeviceAwareComponent;