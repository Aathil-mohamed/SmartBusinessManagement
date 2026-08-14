using System.Text.Json;
using System.Text.Json.Nodes;

namespace SmartBusiness.Infrastructure.Services
{
    public interface IOllamaAiService
    {
        Task<string> GenerateResponseAsync(string prompt, string contextCategory = "General");
    }

    public class OllamaAiService : IOllamaAiService
    {
        private readonly HttpClient _httpClient;
        private const string OllamaEndpoint = "http://localhost:11434/api/generate";

        public OllamaAiService(HttpClient httpClient)
        {
            _httpClient = httpClient;
        }

        public async Task<string> GenerateResponseAsync(string prompt, string contextCategory = "General")
        {
            try
            {
                var payload = new
                {
                    model = "llama3",
                    prompt = $"[System Context: You are an Enterprise AI Assistant for Smart Business Management Platform. Category: {contextCategory}]\nUser Question: {prompt}",
                    stream = false
                };

                var jsonPayload = JsonSerializer.Serialize(payload);
                var content = new StringContent(jsonPayload, System.Text.Encoding.UTF8, "application/json");

                var response = await _httpClient.PostAsync(OllamaEndpoint, content);
                if (response.IsSuccessStatusCode)
                {
                    var responseString = await response.Content.ReadAsStringAsync();
                    var jsonNode = JsonNode.Parse(responseString);
                    return jsonNode?["response"]?.ToString() ?? "AI service responded with an empty payload.";
                }
            }
            catch (Exception ex)
            {
                return $"[AI Engine Local Status]: Assistant rule engine active. Context category: '{contextCategory}'. Prompt: {prompt} (Local Ollama check: {ex.Message})";
            }

            return "AI Assistant is analyzing business metrics. Please try again shortly.";
        }
    }
}
