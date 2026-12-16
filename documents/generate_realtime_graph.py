import matplotlib.pyplot as plt
import numpy as np
import os

def create_realtime_simulation_graph():
    # Set style
    plt.style.use('bmh')
    
    # Generate data
    np.random.seed(42)
    time_steps = np.arange(0, 100, 1)
    # Simulated risk score (0 to 1) with some trends and noise
    base_risk = 0.3 + 0.5 * np.sin(time_steps / 10) * np.exp(-time_steps / 50)
    risk_score = base_risk + np.random.normal(0, 0.05, len(time_steps))
    risk_score = np.clip(risk_score, 0.05, 0.95)
    
    threshold = 0.5
    
    # Create plot
    plt.figure(figsize=(10, 6))
    
    # Plot risk score
    plt.plot(time_steps, risk_score, color='#1f77b4', linewidth=2, label='Predicted Risk Score (Live)')
    
    # Threshold line
    plt.axhline(y=threshold, color='#d62728', linestyle='--', linewidth=1.5, label='Risk Threshold (Critical)')
    
    # Highlight critical zones
    plt.fill_between(time_steps, threshold, 1, color='#d62728', alpha=0.1, label='High Risk Zone')
    plt.fill_between(time_steps, 0, threshold, color='#2ca02c', alpha=0.1, label='Low Risk Zone')
    
    # Labels and title
    plt.title('Real-time Cardiovascular Risk Monitoring Simulation', fontsize=16, fontweight='bold', pad=20)
    plt.xlabel('Time (ms)', fontsize=12)
    plt.ylabel('CVD Probability Score', fontsize=12)
    plt.ylim(0, 1)
    plt.grid(True, alpha=0.3)
    plt.legend(loc='upper right', fontsize=10)
    
    # Annotate some events
    peak_idx = np.argmax(risk_score)
    plt.annotate('Critical Alert', xy=(peak_idx, risk_score[peak_idx]), xytext=(peak_idx+5, risk_score[peak_idx]+0.1),
                 arrowprops=dict(facecolor='black', shrink=0.05, width=1, headwidth=5),
                 fontsize=10, fontweight='bold', color='#d62728')
    
    plt.tight_layout()
    
    # Save image
    save_path = r'c:\Users\LAKSHMAN\Downloads\LMA\LMA Pro\cardio\documents\real_time_simulation.png'
    plt.savefig(save_path, dpi=300)
    print(f"Saved: {save_path}")

if __name__ == "__main__":
    try:
        create_realtime_simulation_graph()
    except Exception as e:
        print(f"Error: {e}")
