using backend.DTOs;
using backend.Entities;
using backend.Interfaces;
using backend.Data;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace backend.Services;

public class SubTaskService : ISubTaskService
{
    private readonly AppDbContext _context;

    public SubTaskService(AppDbContext context)
    {
        _context = context;
    }

    public async Task<SubTask> CreateAsync(CreateSubTaskDto dto)
    {
        var subTask = new SubTask
        {
            Title = dto.Title,
            TodoId = dto.TodoId,
            IsCompleted = false
        };

        _context.SubTasks.Add(subTask);
        await _context.SaveChangesAsync();

        return subTask;
    }

    public async Task<SubTask?> GetByIdAsync(int id)
    {
        return await _context.SubTasks.FirstOrDefaultAsync(s => s.Id == id);
    }

    public async Task<IEnumerable<SubTask>> GetAllByTodoIdAsync(int todoId)
    {
        return await _context.SubTasks
            .Where(s => s.TodoId == todoId)
            .ToListAsync();
    }

    public async Task<SubTask?> UpdateAsync(UpdateSubTaskDto dto)
    {
        var subTask = await _context.SubTasks.FirstOrDefaultAsync(s => s.Id == dto.Id);
        if (subTask == null)
            return null;

        subTask.Title = dto.Title;
        subTask.IsCompleted = dto.IsCompleted;

        await _context.SaveChangesAsync();
        return subTask;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var subTask = await _context.SubTasks.FirstOrDefaultAsync(s => s.Id == id);
        if (subTask == null)
            return false;

        _context.SubTasks.Remove(subTask);
        await _context.SaveChangesAsync();
        return true;
    }
}
