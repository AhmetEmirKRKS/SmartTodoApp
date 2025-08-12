using backend.DTOs;
using backend.Entities;
using System.Threading.Tasks;

namespace backend.Interfaces;

public interface IUserService
{
    Task<User?> RegisterAsync(RegisterUserDto dto);
    Task<User?> LoginAsync(LoginUserDto dto);
    Task LogoutAsync(int userId);
}
