using backend.DTOs;
using backend.Entities;
using backend.Interfaces;
using Microsoft.AspNetCore.Mvc;
using System.Threading.Tasks;

namespace backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class UserController : ControllerBase
{
    private readonly IUserService _userService;

    public UserController(IUserService userService)
    {
        _userService = userService;
    }

    [HttpPost("register")]
    public async Task<IActionResult> Register(RegisterUserDto dto)
    {
        var user = await _userService.RegisterAsync(dto);
        if (user == null)
            return BadRequest("Username already exists or passwords do not match");

        return Ok(new { user.Id, user.Username, user.Email });
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login(LoginUserDto dto)
    {
        var user = await _userService.LoginAsync(dto);
        if (user == null)
            return Unauthorized("Invalid username or password");

        return Ok(new { user.Id, user.Username, user.Email });
    }

    [HttpPost("logout/{userId}")]
    public async Task<IActionResult> Logout(int userId)
    {
        await _userService.LogoutAsync(userId);
        return Ok("Logged out");
    }
}
