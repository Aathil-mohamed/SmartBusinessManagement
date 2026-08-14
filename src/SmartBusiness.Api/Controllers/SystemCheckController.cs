using Microsoft.AspNetCore.Mvc;
using SmartBusiness.Infrastructure.Services;

namespace SmartBusiness.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class SystemCheckController : ControllerBase
    {
        private readonly IOllamaAiService _aiService;

        public SystemCheckController(IOllamaAiService aiService)
        {
            _aiService = aiService;
        }

        [HttpGet("status")]
        public IActionResult GetStatus()
        {
            return Ok(new
            {
                Status = "Healthy",
                Platform = "Smart Business Management Platform (ERP + CRM + AI)",
                Timestamp = DateTime.UtcNow,
                Environment = new
                {
                    Database = "PostgreSQL (EF Core Provider Configured)",
                    Cache = "Redis / In-Memory Fallback Provider Configured",
                    LocalAI = "Ollama Client Configured (http://localhost:11434)"
                }
            });
        }

        [HttpPost("ai/chat")]
        public async Task<IActionResult> AskAi([FromBody] AiRequest request)
        {
            var response = await _aiService.GenerateResponseAsync(request.Prompt, request.Category ?? "General");
            return Ok(new { Prompt = request.Prompt, Response = response, Timestamp = DateTime.UtcNow });
        }
    }

    public class AiRequest
    {
        public string Prompt { get; set; } = string.Empty;
        public string? Category { get; set; }
    }
}
