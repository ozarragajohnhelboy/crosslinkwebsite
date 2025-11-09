import React from 'react'
import './AnimatedBackground.css'

function AnimatedBackground() {
  return (
    <div className="animated-background">
      <div className="network-grid">
        <div className="network-node node-1"></div>
        <div className="network-node node-2"></div>
        <div className="network-node node-3"></div>
        <div className="network-node node-4"></div>
        <div className="network-node node-5"></div>
        <div className="network-node node-6"></div>
        <div className="network-node node-7"></div>
        <div className="network-node node-8"></div>
      </div>

      <svg className="network-connections" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
        <line className="net-line line-1" x1="150" y1="200" x2="400" y2="300" />
        <line className="net-line line-2" x1="400" y1="300" x2="650" y2="250" />
        <line className="net-line line-3" x1="650" y1="250" x2="900" y2="350" />
        <line className="net-line line-4" x1="150" y1="200" x2="350" y2="500" />
        <line className="net-line line-5" x1="350" y1="500" x2="700" y2="550" />
        <line className="net-line line-6" x1="700" y1="550" x2="900" y2="350" />
        <line className="net-line line-7" x1="400" y1="300" x2="700" y2="550" />
        
        <circle className="data-packet packet-1" cx="150" cy="200" r="6">
          <animateMotion dur="4s" repeatCount="indefinite" path="M0,0 L250,100 L500,50 L750,150" />
        </circle>
        <circle className="data-packet packet-2" cx="150" cy="200" r="6">
          <animateMotion dur="5s" repeatCount="indefinite" path="M0,0 L200,300 L550,350" />
        </circle>
        <circle className="data-packet packet-3" cx="400" cy="300" r="6">
          <animateMotion dur="3.5s" repeatCount="indefinite" path="M0,0 L300,250" />
        </circle>
      </svg>

      <div className="binary-stream stream-1">
        <span>1</span><span>0</span><span>1</span><span>1</span><span>0</span>
        <span>0</span><span>1</span><span>0</span><span>1</span><span>1</span>
      </div>
      <div className="binary-stream stream-2">
        <span>0</span><span>1</span><span>1</span><span>0</span><span>1</span>
        <span>1</span><span>0</span><span>0</span><span>1</span><span>0</span>
      </div>
      <div className="binary-stream stream-3">
        <span>1</span><span>1</span><span>0</span><span>1</span><span>0</span>
        <span>0</span><span>1</span><span>1</span><span>0</span><span>1</span>
      </div>

      <div className="code-terminal terminal-1">
        <div className="terminal-line">&gt; npm run build</div>
        <div className="terminal-line">&gt; deploying...</div>
        <div className="terminal-line">&gt; success</div>
      </div>

      <div className="code-terminal terminal-2">
        <div className="terminal-line">&gt; git push origin</div>
        <div className="terminal-line">&gt; processing...</div>
        <div className="terminal-line">&gt; done</div>
      </div>

      <div className="data-flow flow-1"></div>
      <div className="data-flow flow-2"></div>
      <div className="data-flow flow-3"></div>
      <div className="data-flow flow-4"></div>

      <div className="circuit-board">
        <div className="circuit-line circuit-h-1"></div>
        <div className="circuit-line circuit-h-2"></div>
        <div className="circuit-line circuit-h-3"></div>
        <div className="circuit-line circuit-v-1"></div>
        <div className="circuit-line circuit-v-2"></div>
        <div className="circuit-node cnode-1"></div>
        <div className="circuit-node cnode-2"></div>
        <div className="circuit-node cnode-3"></div>
        <div className="circuit-node cnode-4"></div>
      </div>

      <div className="floating-tech tech-1">
        <div className="tech-symbol">&lt;/&gt;</div>
      </div>
      <div className="floating-tech tech-2">
        <div className="tech-symbol">&#123; &#125;</div>
      </div>
      <div className="floating-tech tech-3">
        <div className="tech-symbol">[ ]</div>
      </div>

      <div className="particle particle-1"></div>
      <div className="particle particle-2"></div>
      <div className="particle particle-3"></div>
      <div className="particle particle-4"></div>
      <div className="particle particle-5"></div>
      <div className="particle particle-6"></div>
      <div className="particle particle-7"></div>
      <div className="particle particle-8"></div>
    </div>
  )
}

export default AnimatedBackground

