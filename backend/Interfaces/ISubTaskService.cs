using backend.DTOs;
using backend.Entities;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace backend.Interfaces;

public interface ISubTaskService
{
    Task<SubTask> CreateAsync(CreateSubTaskDto dto);
    Task<SubTask?> GetByIdAsync(int id);
    Task<IEnumerable<SubTask>> GetAllByTodoIdAsync(int todoId);
    Task<SubTask?> UpdateAsync(UpdateSubTaskDto dto);
    Task<bool> DeleteAsync(int id);
}
