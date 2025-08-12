namespace backend.DTOs;

public class UpdateTodoDto
{
    public int Id { get; set; }
    public string Title { get; set; } = null!;
    public string? Description { get; set; }
    public DateTime? Deadline { get; set; }
    public bool IsCompleted { get; set; }
    public string? Priority { get; set; }
    
}
