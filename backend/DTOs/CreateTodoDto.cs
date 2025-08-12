namespace backend.DTOs;

public class CreateTodoDto
{
    public string Title { get; set; } = null!;
    public string? Description { get; set; }
    public DateTime? Deadline { get; set; }
    public int UserId { get; set; }
    public string? Priority { get; set; }
    
}
