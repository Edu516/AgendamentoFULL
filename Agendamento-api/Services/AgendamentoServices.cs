 using Data;
using Microsoft.EntityFrameworkCore;
using Models;

namespace Services;

public class AgendamentoService
{
    private readonly AppDbContext _context;

    public AgendamentoService(AppDbContext context)
    {
        _context = context;
    }

    public async Task<AgendamentoModel> CriarAgendamento(AgendamentoModel agendamento)
    {
        _context.Agendamentos.Add(agendamento);
        await _context.SaveChangesAsync();
        return agendamento;
    }

    public async Task<List<AgendamentoModel>> ListarAgendamentos()
    {
        return await _context.Agendamentos.ToListAsync();
    }

    public async Task<AgendamentoModel> ObterPorId(int id)
    {
        var agendamento = await _context.Agendamentos
            .FirstOrDefaultAsync(age => age.Id == id);

        if (agendamento is null)
            throw new KeyNotFoundException($"Agendamento {id} não encontrado.");

        return agendamento;
    }

    public async Task<AgendamentoModel?> Atualizar(int id, AgendamentoModel agendamentoAtualizado)
    {
        var agendamento = await _context.Agendamentos.FirstOrDefaultAsync(age => age.Id == id);
        if (agendamento == null) return null;

        agendamento.Nome    = agendamentoAtualizado.Nome;
        agendamento.Contato = agendamentoAtualizado.Contato;
        agendamento.Dia     = agendamentoAtualizado.Dia;
        agendamento.Horario = agendamentoAtualizado.Horario;

        await _context.SaveChangesAsync();
        return agendamento;
    }

    public async Task<bool> Deletar(int id) 
    {
        var agendamento = await _context.Agendamentos.FirstOrDefaultAsync(age => age.Id == id);
        if (agendamento == null) return false;

        _context.Agendamentos.Remove(agendamento);
        await _context.SaveChangesAsync();
        return true;
    }
}