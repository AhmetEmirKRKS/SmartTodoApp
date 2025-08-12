using backend.DTOs;
using backend.Entities;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace backend.Interfaces;

public interface ITodoService
{
    Task<Todo> CreateAsync(CreateTodoDto dto);
    Task<Todo?> GetByIdAsync(int id);
    Task<IEnumerable<Todo>> GetAllByUserIdAsync(int userId);
    Task<Todo?> UpdateAsync(UpdateTodoDto dto);
    Task<bool> SoftDeleteAsync(int id);
}
