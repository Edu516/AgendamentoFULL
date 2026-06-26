using Microsoft.AspNetCore.Mvc;
using Models;
using Services;

namespace Controllers;

[ApiController]
[Route("api/[controller]")]
public class AgendamentoController : ControllerBase
{
    private readonly AgendamentoService _service;

    public AgendamentoController(AgendamentoService service) 
    {
        _service = service;
    }

    [HttpPost]
    public async Task<ActionResult<AgendamentoModel>>Criar(AgendamentoModel agendamento)
    {
        var resultado = await _service.CriarAgendamento(agendamento);
        return CreatedAtAction(nameof(_service.ObterPorId), new { id = resultado.Id }, resultado);
    }

    [HttpGet]
    public async Task<ActionResult<List<AgendamentoModel>>> ObterTodos() 
    {
        var agendamentos = await _service.ListarAgendamentos();
        return Ok(agendamentos);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<AgendamentoModel>> ObterPorId(int id)
    {
        var agendamento = await _service.ObterPorId(id);
        if (agendamento == null) return NotFound();

        return Ok(agendamento);
    }

    [HttpPut("{id}")]
    public async Task<ActionResult<AgendamentoModel>> Atualizar(int id, AgendamentoModel agendamento)
    {
        var resultado = await _service.Atualizar(id, agendamento);
        if (resultado == null) return NotFound();
        return Ok(resultado);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Deletar(int id)
    {
        var sucesso = await _service.Deletar(id);
        if (!sucesso) return NotFound();
        return NoContent();
    }

}