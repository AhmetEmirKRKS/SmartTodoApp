namespace backend.Entities;

public class Todo
{
    public int Id { get; set; }
    public string? Title { get; set; }
    public string? Description { get; set; }
    public DateTime? Deadline { get; set; }
    public bool IsCompleted { get; set; }
    public bool IsDeleted { get; set; }
    public int UserId { get; set; }
    public string? Priority { get; set; }
}
