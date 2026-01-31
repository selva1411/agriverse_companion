// src/services/aiService.ts

export interface AIResponse {
  response: string;
  confidence: number;
  sources?: string[];
  suggestedActions?: string[];
}

class AIService {
  private static instance: AIService;
  
  private constructor() {}

  static getInstance(): AIService {
    if (!AIService.instance) {
      AIService.instance = new AIService();
    }
    return AIService.instance;
  }

  // Enhanced AI response generation with contextual awareness
  async getFarmingAdvice(query: string, context?: any): Promise<AIResponse> {
    const lowerQuery = query.toLowerCase();
    
    // Direct keyword matching with expanded terms
    if (lowerQuery.includes('irrigate') || lowerQuery.includes('water') || 
        lowerQuery.includes('moisture') || lowerQuery.includes('dry') || 
        lowerQuery.includes('irrigation')) {
      return this.getIrrigationAdvice(lowerQuery, context);
    }
    
    if (lowerQuery.includes('harvest') || lowerQuery.includes('reap') || 
        lowerQuery.includes('collect') || lowerQuery.includes('ready') || 
        lowerQuery.includes('harvesting')) {
      return this.getHarvestingAdvice(lowerQuery, context);
    }
    
    if (lowerQuery.includes('price') || lowerQuery.includes('market') || 
        lowerQuery.includes('sell') || lowerQuery.includes('buy') || 
        lowerQuery.includes('rate') || lowerQuery.includes('prices') || 
        lowerQuery.includes('trading')) {
      return this.getMarketAdvice(lowerQuery, context);
    }
    
    if (lowerQuery.includes('pest') || lowerQuery.includes('insect') || 
        lowerQuery.includes('disease') || lowerQuery.includes('bug') || 
        lowerQuery.includes('attack') || lowerQuery.includes('infestation')) {
      return this.getPestAdvice(lowerQuery, context);
    }
    
    if (lowerQuery.includes('weather') || lowerQuery.includes('rain') || 
        lowerQuery.includes('sun') || lowerQuery.includes('temperature') || 
        lowerQuery.includes('climate') || lowerQuery.includes('forecast')) {
      return this.getWeatherAdvice(lowerQuery, context);
    }
    
    if (lowerQuery.includes('fertilizer') || lowerQuery.includes('manure') || 
        lowerQuery.includes('nitrogen') || lowerQuery.includes('npk') || 
        lowerQuery.includes('nutrient') || lowerQuery.includes('fertilizers')) {
      return this.getFertilizerAdvice(lowerQuery, context);
    }
    
    if (lowerQuery.includes('wheat') || lowerQuery.includes('rice') || 
        lowerQuery.includes('corn') || lowerQuery.includes('cotton') || 
        lowerQuery.includes('sugarcane') || lowerQuery.includes('tomato') || 
        lowerQuery.includes('crop')) {
      return this.getCropSpecificAdvice(lowerQuery, context);
    }
    
    return this.getGeneralAdvice(lowerQuery, context);
  }

  private getIrrigationAdvice(query: string, context?: any): AIResponse {
    const responses = [
      "Based on current soil conditions and crop stage, I recommend irrigating every 3-4 days. The optimal timing is early morning (6-8 AM) to reduce evaporation loss. Monitor soil moisture levels - aim for 65-75% for most crops.",
      "For efficient water usage, consider drip irrigation systems which can save up to 40% water compared to flood irrigation. Current soil moisture is at optimal levels, so you can maintain your regular schedule.",
      "Water stress signs to watch for: wilting leaves during mid-day, soil cracking, and stunted growth. Your crops appear healthy currently, but increase watering frequency during the upcoming heat wave."
    ];
    
    return {
      response: responses[Math.floor(Math.random() * responses.length)],
      confidence: 0.92,
      sources: ["Irrigation Management Guide", "Soil Moisture Data"],
      suggestedActions: ["Check soil moisture daily", "Adjust irrigation schedule based on weather", "Consider mulching to retain moisture"]
    };
  }

  private getHarvestingAdvice(query: string, context?: any): AIResponse {
    const responses = [
      "Harvest timing is crucial for maximum yield and quality. For your crop type, look for these indicators: color change to golden yellow, grain hardness test, and moisture content around 20-25%. Current conditions are favorable for harvesting in the next 7-10 days.",
      "Pre-harvest checklist: Check maturity indices, prepare storage facilities, arrange labor, and monitor weather forecasts. The upcoming week shows clear skies - ideal harvesting conditions.",
      "Post-harvest handling: Dry grains to 14% moisture content, clean thoroughly, and store in pest-free conditions. Consider market timing - prices tend to be favorable 2-3 weeks after peak harvest season."
    ];
    
    return {
      response: responses[Math.floor(Math.random() * responses.length)],
      confidence: 0.88,
      sources: ["Harvest Timing Guide", "Crop Maturity Data"],
      suggestedActions: ["Monitor crop maturity daily", "Prepare harvesting equipment", "Check storage facility readiness"]
    };
  }

  private getMarketAdvice(query: string, context?: any): AIResponse {
    const responses = [
      "Current market analysis shows favorable conditions. Prices are trending upward due to seasonal demand and reduced supply from major producing regions. Consider holding your produce for 10-15 days for better returns.",
      "Market intelligence indicates strong demand in the processing sector. The current price premium for organic produce is 15-20%. Quality grading and proper packaging can fetch additional premiums.",
      "Trading strategy: Sell 30% immediately for cash flow, hold 50% for 2-3 weeks when prices typically peak, and reserve 20% for spot market opportunities. Monitor daily price movements through agricultural exchanges."
    ];
    
    return {
      response: responses[Math.floor(Math.random() * responses.length)],
      confidence: 0.85,
      sources: ["Market Price Analysis", "Supply Chain Data"],
      suggestedActions: ["Track daily price movements", "Grade and sort produce by quality", "Negotiate with multiple buyers"]
    };
  }

  private getPestAdvice(query: string, context?: any): AIResponse {
    const responses = [
      "Integrated Pest Management approach recommended: Start with regular field scouting twice weekly, use pheromone traps for early detection, and apply biocontrol agents like neem formulations. Current pest pressure is low but monitor aphid populations.",
      "Preventive measures are more effective than curative treatments. Maintain field hygiene, practice crop rotation, encourage beneficial insects, and use resistant varieties. Early intervention can prevent major outbreaks and reduce pesticide costs by 60%.",
      "Biological control options: Ladybird beetles for aphid control, trichogramma wasps for bollworm management, and bacillus thuringiensis for caterpillar control. Chemical sprays should be last resort and applied during evening hours for maximum effectiveness."
    ];
    
    return {
      response: responses[Math.floor(Math.random() * responses.length)],
      confidence: 0.90,
      sources: ["Pest Management Guide", "IPM Database"],
      suggestedActions: ["Conduct weekly field inspections", "Install sticky traps for monitoring", "Maintain spray records and schedules"]
    };
  }

  private getWeatherAdvice(query: string, context?: any): AIResponse {
    const responses = [
      "Extended forecast shows mixed conditions ahead. Expect scattered showers mid-week with temperatures ranging 26-32°C. Good window for field operations Tuesday-Thursday, postpone spraying activities during rain periods.",
      "Weather advisory: Heat wave expected next weekend with temperatures reaching 38°C. Increase irrigation frequency, provide shade for young plants, and avoid field work during peak heat hours (11 AM - 3 PM).",
      "Monsoon update: 60% chance of moderate rainfall in the next 48 hours. Ideal conditions for transplanting operations. Prepare drainage systems and postpone fertilizer application until after rains to prevent nutrient leaching."
    ];
    
    return {
      response: responses[Math.floor(Math.random() * responses.length)],
      confidence: 0.87,
      sources: ["Weather Forecast Service", "Meteorological Data"],
      suggestedActions: ["Plan field activities around weather windows", "Prepare contingency plans for extreme weather", "Monitor weather alerts daily"]
    };
  }

  private getFertilizerAdvice(query: string, context?: any): AIResponse {
    const responses = [
      "Nutrient management strategy: Conduct soil test to determine exact requirements. For your crop stage, apply balanced NPK with emphasis on potassium for fruit development. Consider foliar feeding for quick nutrient uptake.",
      "Organic amendment recommendation: Combine chemical fertilizers with organic manures for sustained nutrient release. Vermicompost (2-3 tons/hectare) improves soil structure and water retention while reducing synthetic fertilizer needs by 25%.",
      "Fertilizer timing is critical: Split applications are more effective than single dose. Apply 50% basal dressing at planting, 30% at vegetative stage, and 20% during reproductive phase. Include micronutrients like zinc and boron for optimal yields."
    ];
    
    return {
      response: responses[Math.floor(Math.random() * responses.length)],
      confidence: 0.89,
      sources: ["Fertilizer Management Guide", "Soil Test Results"],
      suggestedActions: ["Take soil samples for analysis", "Follow recommended application rates", "Maintain fertilizer application records"]
    };
  }

  private getCropSpecificAdvice(query: string, context?: any): AIResponse {
    const responses = [
      "For your specific crop, I recommend focusing on variety selection, proper spacing, and timely interventions. Different crops have unique requirements - would you like advice tailored to your particular crop type?",
      "Crop-specific management varies significantly. Factors like growth stage, local climate, and soil conditions all influence best practices. Could you share more details about which crop you're growing?",
      "Each crop has its own optimal practices. From planting techniques to harvest timing, the specifics matter greatly. Tell me which crop you're working with for more targeted advice."
    ];
    
    return {
      response: responses[Math.floor(Math.random() * responses.length)],
      confidence: 0.80,
      sources: ["Crop-Specific Guides", "Local Extension Services"],
      suggestedActions: ["Specify your crop type", "Share current growth stage", "Mention any specific challenges"]
    };
  }

  private getGeneralAdvice(query: string, context?: any): AIResponse {
    const responses = [
      "I can help you with crop management, weather insights, market analysis, pest control, irrigation scheduling, and general agricultural best practices. What specific aspect of farming would you like assistance with today?",
      "As your farming assistant, I specialize in practical agricultural advice backed by data and research. Whether it's optimizing yields, reducing costs, or improving quality, I'm here to help. Please share more details about your specific situation.",
      "I understand you're looking for farming guidance. To provide the most relevant advice, could you tell me more about your crop type, current growth stage, location, or specific challenges you're facing? This will help me give you personalized recommendations.",
      "I'm equipped to assist with various farming topics including irrigation, harvesting, market analysis, pest management, and crop care. What particular area would you like guidance on?",
      "My expertise covers irrigation scheduling, harvest timing, market price analysis, pest prevention, weather planning, and fertilizer management. Which topic interests you most today?"
    ];
    
    return {
      response: responses[Math.floor(Math.random() * responses.length)],
      confidence: 0.75,
      sources: ["General Agricultural Knowledge"],
      suggestedActions: ["Specify crop type and location", "Describe current situation", "Mention specific challenges", "Ask about particular farming aspect"]
    };
  }

  // Simulate API delay for realistic experience
  async simulateProcessing(delay: number = 1500): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, delay));
  }
}

export default AIService.getInstance();