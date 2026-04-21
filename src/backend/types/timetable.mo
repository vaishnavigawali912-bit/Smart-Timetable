import Common "common";

module {
  public type ClassEntry = {
    id : Common.ClassId;
    subject : Text;
    day : Nat; // 0-6 for Mon-Sun
    startTime : Common.TimeString;
    endTime : Common.TimeString;
    instructor : Text;
    colorIndex : Nat;
  };

  public type ClassInput = {
    subject : Text;
    day : Nat;
    startTime : Common.TimeString;
    endTime : Common.TimeString;
    instructor : Text;
    colorIndex : Nat;
  };

  public type AddResult = { #ok : ClassEntry; #err : Text };
  public type UpdateResult = { #ok : ClassEntry; #err : Text };
  public type DeleteResult = { #ok; #err : Text };
};
